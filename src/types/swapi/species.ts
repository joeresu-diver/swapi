import type { ISODateTimeString, ResourceUrl } from "./common";
import type { Film } from "./film";
import type { Person } from "./person";
import type { Planet } from "./planet";

export interface Specie {
  name: string;
  classification: string;
  designation: string;
  average_height: string;
  average_lifespan: string;
  eye_colors: string;
  hair_colors: string;
  skin_colors: string;
  language: string;
  homeworld: Planet["url"] | null;
  people: Person["url"][];
  films: Film["url"][];
  url: ResourceUrl;
  created: ISODateTimeString;
  edited: ISODateTimeString;
}

export type Species = Specie;
