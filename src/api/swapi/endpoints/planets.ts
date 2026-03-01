import type { PlanetPayload, PlanetsListPayload, SwapiDetailParams, SwapiListParams } from "../../../types/swapi/api";
import { swapiGet } from "../client";
import { buildDetailQuery, buildListQuery } from "./utils";

export const planets = {
  list: (params?: SwapiListParams) => swapiGet<PlanetsListPayload>("planets/", buildListQuery(params)),
  detail: (id: string | number, params?: SwapiDetailParams) =>
    swapiGet<PlanetPayload>(`planets/${id}/`, buildDetailQuery(params))
};
