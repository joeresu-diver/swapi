import { useEffect, useState } from "react";
import { swapiGet } from "../../api/swapi/client";

interface ResourceDetailProps {
  title: string;
  data: object;
  navigate?: (path: string) => void;
}

function formatValue(value: unknown): string {
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }

  return JSON.stringify(value);
}

function isResourceUrl(value: unknown): value is string {
  return typeof value === "string" && value.startsWith("http") && value.includes("/api/");
}

const typeMap: Record<string, string> = {
  films: "film",
  people: "person",
  planets: "planet",
  species: "specie",
  vehicles: "vehicle",
  starships: "starship"
};

function ResourceLink({ url, navigate }: { url: string; navigate?: (path: string) => void }) {
  const [label, setLabel] = useState<string>(url);
  const [linkTo, setLinkTo] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const match = url.match(/\/api\/([a-z]+)\/(\d+)\/?$/);
    if (match) {
      const type = match[1];
      const id = match[2];
      const localType = typeMap[type] || type;
      setLinkTo(`/${localType}/${id}`);
    }

    // Try fetching the resource by assuming it returns a JSON with "name" or "title"
    swapiGet<{ name?: string; title?: string }>(url)
      .then((data) => {
        if (mounted && (data.name || data.title)) {
          setLabel(data.name || data.title || url);
        }
      })
      .catch((e) => {
        console.error("Failed to fetch resource name", url, e);
      });

    return () => {
      mounted = false;
    };
  }, [url]);

  if (linkTo && navigate) {
    return (
      <a
        href={linkTo}
        onClick={(e) => {
          e.preventDefault();
          navigate(linkTo);
        }}
        className="text-left text-[var(--accent)] transition hover:underline focus:outline-none"
      >
        {label}
      </a>
    );
  }

  return <span>{label}</span>;
}

function ResourceValue({ value, navigate }: { value: unknown; navigate?: (path: string) => void }) {
  if (Array.isArray(value)) {
    if (value.length === 0) {
      return <span>[]</span>;
    }
    return (
      <ul className="list-inside list-disc space-y-1">
        {value.map((item, index) => (
          <li key={index} className="break-all">
            {isResourceUrl(item) ? <ResourceLink url={item} navigate={navigate} /> : formatValue(item)}
          </li>
        ))}
      </ul>
    );
  }

  if (isResourceUrl(value)) {
    return <ResourceLink url={value} navigate={navigate} />;
  }

  return <span className="break-all">{formatValue(value)}</span>;
}

function ResourceDetail({ title, data, navigate }: ResourceDetailProps) {
  const entries = Object.entries(data as Record<string, unknown>).filter(([key]) => key !== "url");

  return (
    <article className="mx-auto w-full max-w-4xl rounded-2xl border border-[var(--surface-border)] bg-[var(--surface)] p-6 text-left shadow-sm">
      <h2 className="text-2xl font-bold">{title}</h2>
      <dl className="mt-4 space-y-3">
        {entries.map(([key, value]) => (
          <div key={key} className="rounded-lg border border-[var(--surface-border)] bg-[var(--bg)] p-3">
            <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">{key}</dt>
            <dd className="mt-1 text-sm">
              <ResourceValue value={value} navigate={navigate} />
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export default ResourceDetail;