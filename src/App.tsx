import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";

type ColorMode = "light" | "dark";
type Palette = "default" | "deutan" | "protan";
type Language = "english" | "wookie";
type Page = "films" | "people" | "planets" | "species" | "vehicles" | "starships";

const MODE_KEY = "star-wars-mode";
const PALETTE_KEY = "star-wars-palette";
const LANGUAGE_KEY = "star-wars-language";
const PAGE_KEY = "star-wars-page";
const PALETTE_CLASSES = ["theme-default", "theme-deutan", "theme-protan"];
const PAGE_OPTIONS: ReadonlyArray<{ value: Page; label: string }> = [
  { value: "films", label: "Films" },
  { value: "people", label: "People" },
  { value: "planets", label: "Planets" },
  { value: "species", label: "Species" },
  { value: "vehicles", label: "Vehicles" },
  { value: "starships", label: "Starships" }
];

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [mode, setMode] = useState<ColorMode>(() => {
    const savedMode = localStorage.getItem(MODE_KEY);
    if (savedMode === "light" || savedMode === "dark") {
      return savedMode;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  const [palette, setPalette] = useState<Palette>(() => {
    const savedPalette = localStorage.getItem(PALETTE_KEY);
    if (savedPalette === "default" || savedPalette === "deutan" || savedPalette === "protan") {
      return savedPalette;
    }

    return "default";
  });

  const [language, setLanguage] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
    if (savedLanguage === "english" || savedLanguage === "wookie") {
      return savedLanguage;
    }

    return "english";
  });

  const [page, setPage] = useState<Page>(() => {
    const savedPage = localStorage.getItem(PAGE_KEY);
    if (
      savedPage === "films" ||
      savedPage === "people" ||
      savedPage === "planets" ||
      savedPage === "species" ||
      savedPage === "vehicles" ||
      savedPage === "starships"
    ) {
      return savedPage;
    }

    return "films";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", mode === "dark");
    root.classList.remove(...PALETTE_CLASSES);
    root.classList.add(`theme-${palette}`);
    localStorage.setItem(MODE_KEY, mode);
    localStorage.setItem(PALETTE_KEY, palette);
    localStorage.setItem(LANGUAGE_KEY, language);
    localStorage.setItem(PAGE_KEY, page);
  }, [mode, palette, language, page]);

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
      <header className="sticky top-0 z-20 border-b border-[var(--surface-border)] bg-[var(--surface)]/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--button-bg)] text-xs font-extrabold tracking-wider text-[var(--button-text)]">
              SW
            </span>
            <span className="text-base font-bold uppercase tracking-wide">Star Wars</span>
          </div>

          <button
            type="button"
            className="rounded-md border border-[var(--surface-border)] bg-[var(--bg)] p-2 text-[var(--text)] shadow-sm transition hover:bg-[var(--surface)] lg:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen((value) => !value)}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <div className="hidden items-center justify-end gap-3 text-sm lg:flex">
            <nav className="overflow-x-auto">
              <ul className="flex items-center gap-3 whitespace-nowrap font-semibold">
                {PAGE_OPTIONS.map((item) => (
                  <li key={item.value}>
                    <button
                      type="button"
                      className={`rounded-md px-2 py-1 transition hover:bg-[var(--bg)] hover:text-[var(--text)] ${
                        page === item.value ? "text-[var(--text)]" : "text-[var(--muted)]"
                      }`}
                      onClick={() => setPage(item.value)}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <span className="text-[var(--muted)]">|</span>

            <label className="sr-only" htmlFor="language">
              Language
            </label>
            <select
              id="language"
              className="rounded-md border border-[var(--surface-border)] bg-[var(--bg)] px-2.5 py-1.5 text-sm outline-none ring-[var(--focus-ring)] transition focus:ring-2"
              value={language}
              onChange={(event) => setLanguage(event.target.value as Language)}
            >
              <option value="english">English</option>
              <option value="wookie">Wookie</option>
            </select>

            <label className="sr-only" htmlFor="palette">
              Color Theme
            </label>
            <select
              id="palette"
              className="rounded-md border border-[var(--surface-border)] bg-[var(--bg)] px-2.5 py-1.5 text-sm outline-none ring-[var(--focus-ring)] transition focus:ring-2"
              value={palette}
              onChange={(event) => setPalette(event.target.value as Palette)}
            >
              <option value="default">Standard</option>
              <option value="deutan">Deutan</option>
              <option value="protan">Protan</option>
            </select>

            <button
              type="button"
              onClick={() => setMode(mode === "light" ? "dark" : "light")}
              className="rounded-md border border-[var(--surface-border)] bg-[var(--bg)] p-2 text-[var(--text)] shadow-sm transition hover:bg-[var(--surface)]"
              aria-label={mode === "light" ? "Switch to dark mode" : "Switch to light mode"}
              title={mode === "light" ? "Light mode" : "Dark mode"}
            >
              {mode === "light" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen ? (
          <div className="border-t border-[var(--surface-border)] bg-[var(--surface)] px-4 py-3 lg:hidden">
            <div className="mt-3 space-y-3">
              <div className="space-y-1">
                <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]" htmlFor="page-mobile">
                  Page
                </label>
                <select
                  id="page-mobile"
                  className="w-full rounded-md border border-[var(--surface-border)] bg-[var(--bg)] px-2.5 py-2 text-sm outline-none ring-[var(--focus-ring)] transition focus:ring-2"
                  value={page}
                  onChange={(event) => setPage(event.target.value as Page)}
                >
                  {PAGE_OPTIONS.map((item) => (
                    <option key={`mobile-${item.value}`} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]" htmlFor="language-mobile">
                  Language
                </label>
                <select
                  id="language-mobile"
                  className="w-full rounded-md border border-[var(--surface-border)] bg-[var(--bg)] px-2.5 py-2 text-sm outline-none ring-[var(--focus-ring)] transition focus:ring-2"
                  value={language}
                  onChange={(event) => setLanguage(event.target.value as Language)}
                >
                  <option value="english">English</option>
                  <option value="wookie">Wookie</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]" htmlFor="palette-mobile">
                  Color Theme
                </label>
                <select
                  id="palette-mobile"
                  className="w-full rounded-md border border-[var(--surface-border)] bg-[var(--bg)] px-2.5 py-2 text-sm outline-none ring-[var(--focus-ring)] transition focus:ring-2"
                  value={palette}
                  onChange={(event) => setPalette(event.target.value as Palette)}
                >
                  <option value="default">Standard</option>
                  <option value="deutan">Deutan</option>
                  <option value="protan">Protan</option>
                </select>
              </div>

              <div className="flex items-center justify-between rounded-md border border-[var(--surface-border)] bg-[var(--bg)] px-3 py-2">
                <span className="text-sm font-semibold text-[var(--muted)]">Appearance</span>
                <button
                  type="button"
                  onClick={() => setMode(mode === "light" ? "dark" : "light")}
                  className="rounded-md border border-[var(--surface-border)] bg-[var(--surface)] p-2 text-[var(--text)] shadow-sm transition hover:bg-[var(--bg)]"
                  aria-label={mode === "light" ? "Switch to dark mode" : "Switch to light mode"}
                >
                  {mode === "light" ? <Sun size={18} /> : <Moon size={18} />}
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </header>

      <section className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-14 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Galaxy Data Navigator</h1>
        <div className="mx-auto rounded-full border border-[var(--surface-border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
          Page: {page} | Language: {language === "english" ? "English" : "Wookie"} | Theme: {palette} {mode}
        </div>
      </section>
    </main>
  );
}

export default App;
