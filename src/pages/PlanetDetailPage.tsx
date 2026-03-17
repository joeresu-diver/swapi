import ResourceDetail from "../components/details/ResourceDetail";
import { swapiApi } from "../api/swapi";
import { useSwapiDetail } from "../hooks/useSwapiDetail";
import type { PageProps } from "./PageProps";

function PlanetDetailPage({ navigate, id }: PageProps) {
  const { data, loading, error } = useSwapiDetail(swapiApi.planets.detail, id, "planet");

  if (loading) {
    return <div className="text-center py-4">Loading planet...</div>;
  }

  if (error || !data) {
    return <div className="text-red-500 text-center py-4">Error: {error?.message || "Not found"}</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-start">
        <button
          type="button"
          onClick={() => navigate("/planets")}
          className="rounded-md border border-[var(--surface-border)] bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold text-[var(--muted)] transition hover:bg-[var(--bg)] hover:text-[var(--text)]"
        >
          Back to Planets
        </button>
      </div>
      <ResourceDetail title={data.name} data={data} navigate={navigate} />
    </div>
  );
}

export default PlanetDetailPage;
