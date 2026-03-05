import type { ISODateString, ISODateTimeString, ResourceUrl } from "./common";
import type { Person } from "./person";
import type { Planet } from "./planet";
import type { Species } from "./species";
import type { Starship } from "./starship";
import type { Vehicle } from "./vehicle";

export interface Film {
  title: string;
  episode_id: number;
  opening_crawl: string;
  director: string;
  producer: string;
  release_date: ISODateString;
  species: Species["url"][];
  starships: Starship["url"][];
  vehicles: Vehicle["url"][];
  characters: Person["url"][];
  planets: Planet["url"][];
  url: ResourceUrl;
  created: ISODateTimeString;
  edited: ISODateTimeString;
}
