import type { ISODateTimeString, ResourceUrl } from "./common";
import type { Film } from "./film";
import type { Person } from "./person";

export interface Planet {
  name: string;
  diameter: string;
  rotation_period: string;
  orbital_period: string;
  gravity: string;
  population: string;
  climate: string;
  terrain: string;
  surface_water: string;
  residents: Person["url"][];
  films: Film["url"][];
  url: ResourceUrl;
  created: ISODateTimeString;
  edited: ISODateTimeString;
}
