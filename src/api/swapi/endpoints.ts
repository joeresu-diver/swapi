import { swapiGet } from "./client";
import { films } from "./endpoints/films";
import { people } from "./endpoints/people";
import { planets } from "./endpoints/planets";
import { species } from "./endpoints/species";
import { starships } from "./endpoints/starships";
import { vehicles } from "./endpoints/vehicles";

export interface SwapiRoot {
  people: string;
  planets: string;
  films: string;
  species: string;
  vehicles: string;
  starships: string;
}

export const swapiApi = {
  root: () => swapiGet<SwapiRoot>(""),
  films,
  people,
  planets,
  species,
  starships,
  vehicles
};
