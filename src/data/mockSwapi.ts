import type { Film, Person, Planet, Specie, Starship, Vehicle } from "../types/swapi";

export interface ResourceItem<T> {
  id: string;
  data: T;
}

export const mockPerson: Person = {
  name: "Luke Skywalker",
  birth_year: "19BBY",
  eye_color: "blue",
  gender: "Male",
  hair_color: "blond",
  height: "172",
  mass: "77",
  skin_color: "fair",
  homeworld: "https://swapi.dev/api/planets/1/",
  films: ["https://swapi.dev/api/films/1/", "https://swapi.dev/api/films/2/", "https://swapi.dev/api/films/3/"],
  species: [],
  starships: ["https://swapi.dev/api/starships/12/", "https://swapi.dev/api/starships/22/"],
  vehicles: ["https://swapi.dev/api/vehicles/14/", "https://swapi.dev/api/vehicles/30/"],
  url: "https://swapi.dev/api/people/1/",
  created: "2014-12-09T13:50:51.644000Z",
  edited: "2014-12-20T21:17:56.891000Z"
};

export const mockFilm: Film = {
  title: "A New Hope",
  episode_id: 4,
  opening_crawl:
    "It is a period of civil war. Rebel spaceships, striking from a hidden base, have won their first victory against the evil Galactic Empire.",
  director: "George Lucas",
  producer: "Gary Kurtz, Rick McCallum",
  release_date: "1977-05-25",
  species: ["https://swapi.dev/api/species/1/", "https://swapi.dev/api/species/2/"],
  starships: ["https://swapi.dev/api/starships/2/", "https://swapi.dev/api/starships/3/"],
  vehicles: ["https://swapi.dev/api/vehicles/4/", "https://swapi.dev/api/vehicles/6/"],
  characters: ["https://swapi.dev/api/people/1/", "https://swapi.dev/api/people/5/"],
  planets: ["https://swapi.dev/api/planets/1/", "https://swapi.dev/api/planets/2/"],
  url: "https://swapi.dev/api/films/1/",
  created: "2014-12-10T14:23:31.880000Z",
  edited: "2014-12-20T19:49:45.256000Z"
};

export const mockStarship: Starship = {
  name: "Millennium Falcon",
  model: "YT-1300 light freighter",
  starship_class: "Light freighter",
  manufacturer: "Corellian Engineering Corporation",
  cost_in_credits: "100000",
  length: "34.37",
  crew: "4",
  passengers: "6",
  max_atmosphering_speed: "1050",
  hyperdrive_rating: "0.5",
  MGLT: "75",
  cargo_capacity: "100000",
  consumables: "2 months",
  films: ["https://swapi.dev/api/films/1/", "https://swapi.dev/api/films/2/"],
  pilots: ["https://swapi.dev/api/people/13/", "https://swapi.dev/api/people/14/"],
  url: "https://swapi.dev/api/starships/10/",
  created: "2014-12-10T16:59:45.094000Z",
  edited: "2014-12-20T21:23:49.880000Z"
};

export const mockVehicle: Vehicle = {
  name: "Snowspeeder",
  model: "t-47 airspeeder",
  vehicle_class: "airspeeder",
  manufacturer: "Incom corporation",
  length: "4.5",
  cost_in_credits: "unknown",
  crew: "2",
  passengers: "0",
  max_atmosphering_speed: "650",
  cargo_capacity: "10",
  consumables: "none",
  films: ["https://swapi.dev/api/films/2/"],
  pilots: ["https://swapi.dev/api/people/1/", "https://swapi.dev/api/people/18/"],
  url: "https://swapi.dev/api/vehicles/14/",
  created: "2014-12-15T12:22:12Z",
  edited: "2014-12-20T21:30:21Z"
};

export const mockSpecie: Specie = {
  name: "Human",
  classification: "mammal",
  designation: "sentient",
  average_height: "180",
  average_lifespan: "120",
  eye_colors: "brown, blue, green, hazel, grey, amber",
  hair_colors: "blonde, brown, black, red",
  skin_colors: "caucasian, black, asian, hispanic",
  language: "Galactic Basic",
  homeworld: "https://swapi.dev/api/planets/9/",
  people: ["https://swapi.dev/api/people/1/", "https://swapi.dev/api/people/4/"],
  films: ["https://swapi.dev/api/films/1/", "https://swapi.dev/api/films/2/"],
  url: "https://swapi.dev/api/species/1/",
  created: "2014-12-10T13:52:11.567000Z",
  edited: "2014-12-20T21:36:42.136000Z"
};

export const mockPlanet: Planet = {
  name: "Tatooine",
  diameter: "10465",
  rotation_period: "23",
  orbital_period: "304",
  gravity: "1 standard",
  population: "200000",
  climate: "arid",
  terrain: "desert",
  surface_water: "1",
  residents: ["https://swapi.dev/api/people/1/", "https://swapi.dev/api/people/2/"],
  films: ["https://swapi.dev/api/films/1/", "https://swapi.dev/api/films/3/"],
  url: "https://swapi.dev/api/planets/1/",
  created: "2014-12-09T13:50:49.641000Z",
  edited: "2014-12-20T20:58:18.411000Z"
};

export const people: ResourceItem<Person>[] = [
  { id: "1", data: mockPerson }
];

export const films: ResourceItem<Film>[] = [
  { id: "1", data: mockFilm }
];

export const starships: ResourceItem<Starship>[] = [
  { id: "1", data: mockStarship }
];

export const vehicles: ResourceItem<Vehicle>[] = [
  { id: "1", data: mockVehicle }
];

export const species: ResourceItem<Specie>[] = [
  { id: "1", data: mockSpecie }
];

export const planets: ResourceItem<Planet>[] = [
  { id: "1", data: mockPlanet }
];
