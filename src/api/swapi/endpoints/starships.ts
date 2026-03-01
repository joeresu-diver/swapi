import type { StarshipPayload, StarshipsListPayload, SwapiDetailParams, SwapiListParams } from "../../../types/swapi/api";
import { swapiGet } from "../client";
import { buildDetailQuery, buildListQuery } from "./utils";

export const starships = {
  list: (params?: SwapiListParams) => swapiGet<StarshipsListPayload>("starships/", buildListQuery(params)),
  detail: (id: string | number, params?: SwapiDetailParams) =>
    swapiGet<StarshipPayload>(`starships/${id}/`, buildDetailQuery(params))
};
