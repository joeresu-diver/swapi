import type { ReactNode } from "react";

interface InfoField {
  label: string;
  value: string | number;
}

interface InfoCardProps {
  title: string;
  fields: InfoField[];
  actions?: ReactNode;
}

function InfoCard({ title, fields, actions }: InfoCardProps) {
  return (
    <article className="mx-auto w-full max-w-3xl rounded-2xl border border-[var(--surface-border)] bg-[var(--surface)] p-6 text-left shadow-sm">
      <h2 className="text-2xl font-bold">{title}</h2>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.label} className="rounded-lg border border-[var(--surface-border)] bg-[var(--bg)] p-3">
            <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">{field.label}</dt>
            <dd className="mt-1 break-words text-sm">{field.value}</dd>
          </div>
        ))}
      </dl>
      {actions ? <div className="mt-4">{actions}</div> : null}
    </article>
  );
}

export default InfoCard;
