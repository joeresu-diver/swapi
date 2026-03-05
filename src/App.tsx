import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState, type ComponentType, type ReactElement } from "react";
import type { PageProps } from "./pages/PageProps";
import FilmDetailPage from "./pages/FilmDetailPage";
import FilmsPage from "./pages/FilmsPage";
import PeoplePage from "./pages/PeoplePage";
import PersonDetailPage from "./pages/PersonDetailPage";
import PlanetDetailPage from "./pages/PlanetDetailPage";
import PlanetsPage from "./pages/PlanetsPage";
import SpecieDetailPage from "./pages/SpecieDetailPage";
import SpeciesPage from "./pages/SpeciesPage";
import StarshipDetailPage from "./pages/StarshipDetailPage";
import StarshipsPage from "./pages/StarshipsPage";
import VehicleDetailPage from "./pages/VehicleDetailPage";
import VehiclesPage from "./pages/VehiclesPage";

type ColorMode = "light" | "dark";
type Palette = "default" | "deutan" | "protan";
type Language = "english" | "wookie";
type TopPage = "films" | "people" | "planets" | "species" | "vehicles" | "starships";
type DetailType = "film" | "person" | "planet" | "specie" | "vehicle" | "starship";

type AppRoute =
  | {
      kind: "top";
      page: TopPage;
    }
  | {
      kind: "detail";
      detail: DetailType;
      id: string;
    };

const MODE_KEY = "star-wars-mode";
const PALETTE_KEY = "star-wars-palette";
const LANGUAGE_KEY = "star-wars-language";
const PALETTE_CLASSES = ["theme-default", "theme-deutan", "theme-protan"];

const TOP_PAGE_OPTIONS: ReadonlyArray<{ value: TopPage; label: string }> = [
  { value: "films", label: "Films" },
  { value: "people", label: "People" },
  { value: "planets", label: "Planets" },
  { value: "species", label: "Species" },
  { value: "vehicles", label: "Vehicles" },
  { value: "starships", label: "Starships" }
];

const TOP_PAGE_COMPONENTS: Record<TopPage, ComponentType<PageProps>> = {
  films: FilmsPage,
  people: PeoplePage,
  planets: PlanetsPage,
  species: SpeciesPage,
  vehicles: VehiclesPage,
  starships: StarshipsPage
};

const DETAIL_PAGE_COMPONENTS: Record<DetailType, ComponentType<PageProps>> = {
  film: FilmDetailPage,
  person: PersonDetailPage,
  planet: PlanetDetailPage,
  specie: SpecieDetailPage,
  vehicle: VehicleDetailPage,
  starship: StarshipDetailPage
};

const TOP_TITLES: Record<TopPage, string> = {
  films: "Films",
  people: "People",
  planets: "Planets",
  species: "Species",
  vehicles: "Vehicles",
  starships: "Starships"
};

const DETAIL_TITLES: Record<DetailType, string> = {
  film: "Film",
  person: "Person",
  planet: "Planet",
  specie: "Specie",
  vehicle: "Vehicle",
  starship: "Starship"
};

const DETAIL_TO_TOP: Record<DetailType, TopPage> = {
  film: "films",
  person: "people",
  planet: "planets",
  specie: "species",
  vehicle: "vehicles",
  starship: "starships"
};

const TOP_PAGE_SET = new Set<TopPage>(["films", "people", "planets", "species", "vehicles", "starships"]);
const DETAIL_SET = new Set<DetailType>(["film", "person", "planet", "specie", "vehicle", "starship"]);

function parseRoute(pathname: string): AppRoute {
  const segments = pathname
    .replace(/^\/+|\/+$/g, "")
    .toLowerCase()
    .split("/")
    .filter(Boolean);

  if (segments.length === 1 && TOP_PAGE_SET.has(segments[0] as TopPage)) {
    return { kind: "top", page: segments[0] as TopPage };
  }

  if (segments.length >= 1 && DETAIL_SET.has(segments[0] as DetailType)) {
    return {
      kind: "detail",
      detail: segments[0] as DetailType,
      id: segments[1] || "1"
    };
  }

  return { kind: "top", page: "films" };
}

function routeToPath(route: AppRoute): string {
  if (route.kind === "top") {
    return `/${route.page}`;
  }

  return `/${route.detail}/${route.id}`;
}

function routeTitle(route: AppRoute): string {
  if (route.kind === "top") {
    return `${TOP_TITLES[route.page]} | Star Wars`;
  }

  return `${DETAIL_TITLES[route.detail]} | Star Wars`;
}

function routeNavPage(route: AppRoute): TopPage {
  if (route.kind === "top") {
    return route.page;
  }

  return DETAIL_TO_TOP[route.detail];
}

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

  const [route, setRoute] = useState<AppRoute>(() => parseRoute(window.location.pathname));

  const navigate = (path: string) => {
    const nextRoute = parseRoute(path);
    const nextPath = routeToPath(nextRoute);

    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, "", nextPath);
    }

    setRoute(nextRoute);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", mode === "dark");
    root.classList.remove(...PALETTE_CLASSES);
    root.classList.add(`theme-${palette}`);
    localStorage.setItem(MODE_KEY, mode);
    localStorage.setItem(PALETTE_KEY, palette);
    localStorage.setItem(LANGUAGE_KEY, language);
  }, [mode, palette, language]);

  useEffect(() => {
    const expectedPath = routeToPath(route);
    if (window.location.pathname !== expectedPath) {
      window.history.replaceState(null, "", expectedPath);
    }

    document.title = routeTitle(route);
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const activeNavPage = routeNavPage(route);
  const headerTitle = routeTitle(route);

  let activePage: ReactElement;
  if (route.kind === "top") {
    const TopComponent = TOP_PAGE_COMPONENTS[route.page];
    activePage = <TopComponent navigate={navigate} />;
  } else {
    const DetailComponent = DETAIL_PAGE_COMPONENTS[route.detail];
    activePage = <DetailComponent navigate={navigate} id={route.id} />;
  }

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
      <header className="sticky top-0 z-20 border-b border-[var(--surface-border)] bg-[var(--surface)]/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt="Star Wars logo" className="h-9 w-9 object-contain" />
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
                {TOP_PAGE_OPTIONS.map((item) => (
                  <li key={item.value}>
                    <button
                      type="button"
                      className={`rounded-md px-2 py-1 transition hover:bg-[var(--bg)] hover:text-[var(--text)] ${
                        activeNavPage === item.value ? "text-[var(--text)]" : "text-[var(--muted)]"
                      }`}
                      onClick={() => navigate(`/${item.value}`)}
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
                <label
                  className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
                  htmlFor="page-mobile"
                >
                  Page
                </label>
                <select
                  id="page-mobile"
                  className="w-full rounded-md border border-[var(--surface-border)] bg-[var(--bg)] px-2.5 py-2 text-sm outline-none ring-[var(--focus-ring)] transition focus:ring-2"
                  value={activeNavPage}
                  onChange={(event) => navigate(`/${event.target.value}`)}
                >
                  {TOP_PAGE_OPTIONS.map((item) => (
                    <option key={`mobile-${item.value}`} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label
                  className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
                  htmlFor="language-mobile"
                >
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
                <label
                  className="block text-xs font-semibold uppercase tracking-wide text-[var(--muted)]"
                  htmlFor="palette-mobile"
                >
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

      <section className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-14 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{headerTitle}</h1>
        {activePage}
        <div className="mx-auto rounded-full border border-[var(--surface-border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
          Language: {language === "english" ? "English" : "Wookie"} | Palette: {palette} | Mode: {mode}
        </div>
      </section>
    </main>
  );
}

export default App;
