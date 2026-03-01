import type { ISODateString, ISODateTimeString, ResourceUrl } from "./common";

export interface Film {
  title: string;
  episode_id: number;
  opening_crawl: string;
  director: string;
  producer: string;
  release_date: ISODateString;
  species: ResourceUrl[];
  starships: ResourceUrl[];
  vehicles: ResourceUrl[];
  characters: ResourceUrl[];
  planets: ResourceUrl[];
  url: ResourceUrl;
  created: ISODateTimeString;
  edited: ISODateTimeString;
}
