# Star Wars

Dockerized local setup for the Star Wars frontend (`Vite + React`) with HTTPS on:

- `https://star-wars.localhost`

## Prerequisites

- Node.js + npm (required to run `npm run install:local`)
- Docker (Docker Desktop or Docker Engine with Compose)

Windows (PowerShell as Administrator, using Chocolatey):

```powershell
choco install nodejs-lts docker-desktop -y
```

## Install (Recommended)

```bash
npm run install:local
```

This command does all of the following:

- stops all currently running Docker containers to prevent port conflicts
- runs `docker compose up -d --build`
- runs `npm install` inside the Docker app container
- detects your OS
- adds `127.0.0.1 star-wars.localhost` to your hosts file
- installs/trusts the local SSL certificate from the `star-wars-proxy` container

You may be prompted for elevated privileges (`sudo` on macOS/Linux, Administrator shell on Windows) because host file and certificate trust updates require system-level access.

Then open:

- `https://star-wars.localhost`

## Manual Run (Optional)

If you prefer manual steps:

```bash
docker compose up --build
```

If your OS does not resolve `star-wars.localhost` automatically, add:

```txt
127.0.0.1 star-wars.localhost
```

For SSL trust:

```bash
./scripts/install-local-cert.sh
```

The Nginx container auto-generates a self-signed SSL certificate for `star-wars.localhost` on startup.

## SWAPI API Layer (Prepared)

Typed API helpers are available in:

- `src/api/swapi/endpoints.ts`
- `src/api/swapi/client.ts`

Main usage:

```ts
import { swapiApi } from "./src/api/swapi";

await swapiApi.films.list({ search: "hope" });
await swapiApi.people.list({ search: "luke", format: "wookiee" });
await swapiApi.people.detail(1, { format: "wookiee" });
```

Prepared endpoints:

- `GET /films/` (supports `search`, `format=wookiee`)
- `GET /people/` and `GET /people/:id/`
- `GET /planets/` and `GET /planets/:id/`
- `GET /species/` and `GET /species/:id/`
- `GET /starships/` and `GET /starships/:id/`
- `GET /vehicles/` and `GET /vehicles/:id/`
