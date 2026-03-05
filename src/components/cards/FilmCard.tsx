import type { Film } from "../../types/swapi";
import InfoCard from "./InfoCard";

interface FilmCardProps {
  film: Film;
  onViewDetail?: () => void;
}

function FilmCard({ film, onViewDetail }: FilmCardProps) {
  return (
    <InfoCard
      title={film.title}
      fields={[
        { label: "Episode", value: film.episode_id },
        { label: "Director", value: film.director },
        { label: "Producer", value: film.producer },
        { label: "Release Date", value: film.release_date },
        { label: "Opening Crawl", value: film.opening_crawl },
        { label: "Created", value: film.created },
        { label: "Edited", value: film.edited }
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

export default FilmCard;
