import type { ISODateTimeString, ResourceUrl } from "./common";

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
  homeworld: ResourceUrl;
  people: ResourceUrl[];
  films: ResourceUrl[];
  url: ResourceUrl;
  created: ISODateTimeString;
  edited: ISODateTimeString;
}

export type Species = Specie;
