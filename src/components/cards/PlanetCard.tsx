import type { Planet } from "../../types/swapi";
import InfoCard from "./InfoCard";

interface PlanetCardProps {
  planet: Planet;
  onViewDetail?: () => void;
}

function PlanetCard({ planet, onViewDetail }: PlanetCardProps) {
  return (
    <InfoCard
      title={planet.name}
      fields={[
        { label: "Diameter (km)", value: planet.diameter },
        { label: "Rotation Period", value: planet.rotation_period },
        { label: "Orbital Period", value: planet.orbital_period },
        { label: "Gravity", value: planet.gravity },
        { label: "Population", value: planet.population },
        { label: "Climate", value: planet.climate },
        { label: "Terrain", value: planet.terrain },
        { label: "Surface Water (%)", value: planet.surface_water },
        { label: "Created", value: planet.created },
        { label: "Edited", value: planet.edited }
      ]}
      actions={
        onViewDetail ? (
          <button
            type="button"
            onClick={onViewDetail}
            className="rounded-md border border-[var(--surface-border)] bg-[var(--bg)] px-3 py-1.5 text-sm font-semibold transition hover:bg-[var(--surface)]"
          >
            View detail
          </button>
        ) : undefined
      }
    />
  );
}

export default PlanetCard;
