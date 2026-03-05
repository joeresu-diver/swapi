import type { Person } from "../../types/swapi";
import InfoCard from "./InfoCard";

interface PersonCardProps {
  person: Person;
  onViewDetail?: () => void;
}

function PersonCard({ person, onViewDetail }: PersonCardProps) {
  return (
    <InfoCard
      title={person.name}
      fields={[
        { label: "Birth Year", value: person.birth_year },
        { label: "Eye Color", value: person.eye_color },
        { label: "Gender", value: person.gender },
        { label: "Hair Color", value: person.hair_color },
        { label: "Height (cm)", value: person.height },
        { label: "Mass (kg)", value: person.mass },
        { label: "Skin Color", value: person.skin_color },
        { label: "Created", value: person.created },
        { label: "Edited", value: person.edited }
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

export default PersonCard;
