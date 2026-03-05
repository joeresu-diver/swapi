import type { Film, Person, Planet, Specie, Starship, Vehicle } from "./index";

export type SwapiFormat = "json" | "wookiee";

export interface SwapiListParams {
  search?: string;
  format?: SwapiFormat;
  page?: number;
}

export interface SwapiDetailParams {
  format?: SwapiFormat;
}

export interface SwapiListResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export type WookieePayload = Record<string, unknown>;
export type SwapiPayload<T> = T;

export type FilmListPayload = SwapiPayload<SwapiListResponse<Film>>;
export type PeopleListPayload = SwapiPayload<SwapiListResponse<Person>>;
export type PlanetsListPayload = SwapiPayload<SwapiListResponse<Planet>>;
export type SpeciesListPayload = SwapiPayload<SwapiListResponse<Specie>>;
export type StarshipsListPayload = SwapiPayload<SwapiListResponse<Starship>>;
export type VehiclesListPayload = SwapiPayload<SwapiListResponse<Vehicle>>;

export type FilmPayload = SwapiPayload<Film>;
export type PersonPayload = SwapiPayload<Person>;
export type PlanetPayload = SwapiPayload<Planet>;
export type SpeciePayload = SwapiPayload<Specie>;
export type StarshipPayload = SwapiPayload<Starship>;
export type VehiclePayload = SwapiPayload<Vehicle>;
