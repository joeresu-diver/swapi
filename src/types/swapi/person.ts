import type { ISODateTimeString, ResourceUrl } from "./common";
import type { Film } from "./film";
import type { Planet } from "./planet";
import type { Species } from "./species";
import type { Starship } from "./starship";
import type { Vehicle } from "./vehicle";

export interface Person {
  name: string;
  birth_year: string;
  eye_color: string;
  gender: "Male" | "Female" | "unknown" | "n/a" | "male" | "female";
  hair_color: string;
  height: string;
  mass: string;
  skin_color: string;
  homeworld: Planet["url"];
  films: Film["url"][];
  species: Species["url"][];
  starships: Starship["url"][];
  vehicles: Vehicle["url"][];
  url: ResourceUrl;
  created: ISODateTimeString;
  edited: ISODateTimeString;
}
