import type { Specie } from "../../types/swapi";
import InfoCard from "./InfoCard";

interface SpecieCardProps {
  specie: Specie;
  onViewDetail?: () => void;
}

function SpecieCard({ specie, onViewDetail }: SpecieCardProps) {
  return (
    <InfoCard
      title={specie.name}
      fields={[
        { label: "Classification", value: specie.classification },
        { label: "Designation", value: specie.designation },
        { label: "Average Height", value: specie.average_height },
        { label: "Average Lifespan", value: specie.average_lifespan },
        { label: "Eye Colors", value: specie.eye_colors },
        { label: "Hair Colors", value: specie.hair_colors },
        { label: "Skin Colors", value: specie.skin_colors },
        { label: "Language", value: specie.language },
        { label: "Created", value: specie.created },
        { label: "Edited", value: specie.edited }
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

export default SpecieCard;
