import type { ISODateTimeString, ResourceUrl } from "./common";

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
  residents: ResourceUrl[];
  films: ResourceUrl[];
  url: ResourceUrl;
  created: ISODateTimeString;
  edited: ISODateTimeString;
}
