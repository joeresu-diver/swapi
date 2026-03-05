import type { PlanetPayload, PlanetsListPayload, SwapiDetailParams, SwapiListParams } from "../../../types/swapi/api";
import { swapiGet } from "../client";
import { buildDetailQuery, buildListQuery } from "./utils";

export const planets = {
  list: (paramsOrUrl?: SwapiListParams | string) => {
    if (typeof paramsOrUrl === "string") {
      return swapiGet<PlanetsListPayload>(paramsOrUrl);
    }
    return swapiGet<PlanetsListPayload>("planets/", buildListQuery(paramsOrUrl));
  },
  detail: (id: string | number, params?: SwapiDetailParams) =>
    swapiGet<PlanetPayload>(`planets/${id}/`, buildDetailQuery(params))
};
