import type { StarshipPayload, StarshipsListPayload, SwapiDetailParams, SwapiListParams } from "../../../types/swapi/api";
import { swapiGet } from "../client";
import { buildDetailQuery, buildListQuery } from "./utils";

export const starships = {
  list: (paramsOrUrl?: SwapiListParams | string) => {
    if (typeof paramsOrUrl === "string") {
      return swapiGet<StarshipsListPayload>(paramsOrUrl);
    }
    return swapiGet<StarshipsListPayload>("starships/", buildListQuery(paramsOrUrl));
  },
  detail: (id: string | number, params?: SwapiDetailParams) =>
    swapiGet<StarshipPayload>(`starships/${id}/`, buildDetailQuery(params))
};
