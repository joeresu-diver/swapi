import type { Vehicle } from "../../types/swapi";
import InfoCard from "./InfoCard";

interface VehicleCardProps {
  vehicle: Vehicle;
  onViewDetail?: () => void;
}

function VehicleCard({ vehicle, onViewDetail }: VehicleCardProps) {
  return (
    <InfoCard
      title={vehicle.name}
      fields={[
        { label: "Model", value: vehicle.model },
        { label: "Class", value: vehicle.vehicle_class },
        { label: "Manufacturer", value: vehicle.manufacturer },
        { label: "Length (m)", value: vehicle.length },
        { label: "Cost In Credits", value: vehicle.cost_in_credits },
        { label: "Crew", value: vehicle.crew },
        { label: "Passengers", value: vehicle.passengers },
        { label: "Max Atmosphering Speed", value: vehicle.max_atmosphering_speed },
        { label: "Cargo Capacity (kg)", value: vehicle.cargo_capacity },
        { label: "Consumables", value: vehicle.consumables },
        { label: "Created", value: vehicle.created },
        { label: "Edited", value: vehicle.edited }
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

export default VehicleCard;
