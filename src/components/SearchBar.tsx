import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { debounce } from "../utils/throttle";

interface SearchBarProps {
  placeholder?: string;
  onSearch: (query: string) => void;
  initialValue?: string;
}

export function SearchBar({ placeholder = "Search...", onSearch, initialValue = "" }: SearchBarProps) {
  const [value, setValue] = useState(initialValue);

  // Debounce search
  const debouncedSearch = debounce((query: string) => {
    onSearch(query);
  }, 500);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = e.target.value;
    setValue(nextValue);
    debouncedSearch(nextValue);
  };

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
        <Search className="h-4 w-4 text-[var(--muted)]" />
      </div>
      <input
        type="search"
        className="block w-full rounded-full border border-[var(--surface-border)] bg-[var(--surface)] py-2 pl-10 pr-4 text-sm outline-none ring-[var(--focus-ring)] transition focus:ring-2"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
      />
    </div>
  );
}
