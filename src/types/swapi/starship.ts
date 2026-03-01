import type { ISODateTimeString, ResourceUrl } from "./common";

export interface Starship {
  name: string;
  model: string;
  starship_class: string;
  manufacturer: string;
  cost_in_credits: string;
  length: string;
  crew: string;
  passengers: string;
  max_atmosphering_speed: string;
  hyperdrive_rating: string;
  MGLT: string;
  cargo_capacity: string;
  consumables: string;
  films: ResourceUrl[];
  pilots: ResourceUrl[];
  url: ResourceUrl;
  created: ISODateTimeString;
  edited: ISODateTimeString;
}
