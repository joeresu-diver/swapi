import type { ISODateTimeString, ResourceUrl } from "./common";

export interface Person {
  name: string;
  birth_year: string;
  eye_color: string;
  gender: "Male" | "Female" | "unknown" | "n/a" | "male" | "female";
  hair_color: string;
  height: string;
  mass: string;
  skin_color: string;
  homeworld: ResourceUrl;
  films: ResourceUrl[];
  species: ResourceUrl[];
  starships: ResourceUrl[];
  vehicles: ResourceUrl[];
  url: ResourceUrl;
  created: ISODateTimeString;
  edited: ISODateTimeString;
}
