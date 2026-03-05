import type { Starship } from "../../types/swapi";
import InfoCard from "./InfoCard";

interface StarshipCardProps {
  starship: Starship;
  onViewDetail?: () => void;
}

function StarshipCard({ starship, onViewDetail }: StarshipCardProps) {
  return (
    <InfoCard
      title={starship.name}
      fields={[
        { label: "Model", value: starship.model },
        { label: "Class", value: starship.starship_class },
        { label: "Manufacturer", value: starship.manufacturer },
        { label: "Cost In Credits", value: starship.cost_in_credits },
        { label: "Length (m)", value: starship.length },
        { label: "Crew", value: starship.crew },
        { label: "Passengers", value: starship.passengers },
        { label: "Max Atmosphering Speed", value: starship.max_atmosphering_speed },
        { label: "Hyperdrive Rating", value: starship.hyperdrive_rating },
        { label: "MGLT", value: starship.MGLT },
        { label: "Cargo Capacity (kg)", value: starship.cargo_capacity },
        { label: "Consumables", value: starship.consumables },
        { label: "Created", value: starship.created },
        { label: "Edited", value: starship.edited }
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

export default StarshipCard;
