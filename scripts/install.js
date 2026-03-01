#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";

const DOMAIN = "star-wars.localhost";
const HOST_ENTRY = `127.0.0.1 ${DOMAIN}`;
const PROXY_CONTAINER = "star-wars-proxy";
const CONTAINER_CERT_PATH = `/etc/nginx/certs/${DOMAIN}.crt`;

function log(message) {
  process.stdout.write(`${message}\n`);
}

function fail(message) {
  process.stderr.write(`${message}\n`);
  process.exit(1);
}

function commandExists(command) {
  const checker = process.platform === "win32" ? "where" : "which";
  const result = spawnSync(checker, [command], { stdio: "ignore" });
  return result.status === 0;
}

function run(command, args, options = {}) {
  log(`> ${command} ${args.join(" ")}`);
  const result = spawnSync(command, args, {
    stdio: "inherit",
    ...options
  });

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    throw new Error(`Command failed (${result.status}): ${command} ${args.join(" ")}`);
  }
}

function getComposeCommand() {
  if (!commandExists("docker")) {
    throw new Error("Docker is not installed or not available in PATH.");
  }

  const composeAttempt = spawnSync("docker", ["compose", "version"], { stdio: "ignore" });
  if (composeAttempt.status === 0) {
    return { command: "docker", baseArgs: ["compose"] };
  }

  if (commandExists("docker-compose")) {
    return { command: "docker-compose", baseArgs: [] };
  }

  throw new Error("Neither 'docker compose' nor 'docker-compose' is available.");
}

function runCompose(compose, args) {
  run(compose.command, [...compose.baseArgs, ...args]);
}

function stopAllRunningContainers() {
  const result = spawnSync("docker", ["ps", "-q"], { encoding: "utf8" });
  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    throw new Error("Failed to list running Docker containers.");
  }

  const containerIds = result.stdout
    .split(/\s+/)
    .map((value) => value.trim())
    .filter(Boolean);

  if (containerIds.length === 0) {
    log("No running Docker containers found.");
    return;
  }

  log(`Stopping ${containerIds.length} running Docker container(s) to avoid port conflicts.`);
  run("docker", ["stop", ...containerIds]);
}

function hasHostEntry(content) {
  return content
    .split(/\r?\n/)
    .map((line) => line.replace(/#.*/, "").trim())
    .filter(Boolean)
    .some((line) => line.split(/\s+/).includes(DOMAIN));
}

function ensureHostEntry() {
  const isWindows = process.platform === "win32";
  const hostsPath = isWindows
    ? path.join(process.env.SystemRoot || "C:\\Windows", "System32", "drivers", "etc", "hosts")
    : "/etc/hosts";

  let hostsContent = "";
  try {
    hostsContent = fs.readFileSync(hostsPath, "utf8");
  } catch (error) {
    throw new Error(`Unable to read hosts file at ${hostsPath}: ${error.message}`);
  }

  if (hasHostEntry(hostsContent)) {
    log(`Hosts entry already exists for ${DOMAIN}`);
    return;
  }

  log(`Adding hosts entry to ${hostsPath}`);

  if (isWindows) {
    try {
      fs.appendFileSync(hostsPath, `\r\n${HOST_ENTRY}\r\n`, "utf8");
      return;
    } catch (error) {
      throw new Error(
        `Failed to update Windows hosts file. Run this script from an Administrator shell. Details: ${error.message}`
      );
    }
  }

  try {
    fs.appendFileSync(hostsPath, `\n${HOST_ENTRY}\n`, "utf8");
    return;
  } catch (error) {
    if (error.code !== "EACCES") {
      throw new Error(`Failed to update hosts file. Details: ${error.message}`);
    }
  }

  if (!commandExists("sudo")) {
    throw new Error("Hosts update requires root privileges and sudo is not available.");
  }

  run("sudo", ["sh", "-c", `printf '\\n${HOST_ENTRY}\\n' >> ${hostsPath}`]);
}

function dockerComposeUp(compose) {
  runCompose(compose, ["up", "-d", "--build"]);
}

function installNodeModulesInDocker(compose) {
  runCompose(compose, ["run", "--rm", "--no-deps", "app", "npm", "install"]);
}

function sleep(milliseconds) {
  const end = Date.now() + milliseconds;
  while (Date.now() < end) {
    // Intentional sync wait for setup retries.
  }
}

function copyCertificateToTemp() {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "star-wars-cert-"));
  const certPath = path.join(tempDir, `${DOMAIN}.crt`);

  for (let attempt = 1; attempt <= 15; attempt += 1) {
    const result = spawnSync(
      "docker",
      ["cp", `${PROXY_CONTAINER}:${CONTAINER_CERT_PATH}`, certPath],
      { stdio: "ignore" }
    );

    if (result.status === 0) {
      return { tempDir, certPath };
    }

    if (attempt < 15) {
      log(`Waiting for proxy certificate... (${attempt}/15)`);
      sleep(1000);
    }
  }

  cleanupTempDir(tempDir);
  throw new Error("Could not read SSL certificate from container. Is star-wars-proxy running?");
}

function installCertificateLinux(certPath) {
  if (commandExists("update-ca-certificates")) {
    run("sudo", ["cp", certPath, `/usr/local/share/ca-certificates/${DOMAIN}.crt`]);
    run("sudo", ["update-ca-certificates"]);
    return;
  }

  if (commandExists("update-ca-trust")) {
    run("sudo", ["cp", certPath, `/etc/pki/ca-trust/source/anchors/${DOMAIN}.crt`]);
    run("sudo", ["update-ca-trust"]);
    return;
  }

  throw new Error(
    "No supported Linux certificate tool found (update-ca-certificates/update-ca-trust). Install certificate manually."
  );
}

function installCertificateWindows(certPath) {
  if (!commandExists("powershell")) {
    throw new Error("PowerShell is required to install certificate on Windows.");
  }

  const escapedPath = certPath.replace(/'/g, "''");
  run("powershell", [
    "-NoProfile",
    "-Command",
    `Import-Certificate -FilePath '${escapedPath}' -CertStoreLocation 'Cert:\\LocalMachine\\Root' | Out-Null`
  ]);
}

function installCertificateMac(certPath) {
  run("sudo", [
    "security",
    "add-trusted-cert",
    "-d",
    "-r",
    "trustRoot",
    "-k",
    "/Library/Keychains/System.keychain",
    certPath
  ]);
}

function installCertificate(certPath) {
  if (process.platform === "darwin") {
    installCertificateMac(certPath);
    return;
  }

  if (process.platform === "linux") {
    installCertificateLinux(certPath);
    return;
  }

  if (process.platform === "win32") {
    installCertificateWindows(certPath);
    return;
  }

  throw new Error(`Unsupported platform '${process.platform}'. Install certificate manually.`);
}

function cleanupTempDir(tempDir) {
  try {
    fs.rmSync(tempDir, { recursive: true, force: true });
  } catch (_error) {
    // Best-effort cleanup only.
  }
}

function main() {
  log(`Detected machine: ${process.platform} ${os.arch()}`);

  const compose = getComposeCommand();

  stopAllRunningContainers();
  dockerComposeUp(compose);
  installNodeModulesInDocker(compose);
  ensureHostEntry();

  const { tempDir, certPath } = copyCertificateToTemp();
  try {
    installCertificate(certPath);
  } finally {
    cleanupTempDir(tempDir);
  }

  log("");
  log("Installation complete.");
  log(`Open: https://${DOMAIN}`);
}

try {
  main();
} catch (error) {
  fail(`Setup failed: ${error.message}`);
}
