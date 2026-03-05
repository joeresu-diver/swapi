import type { SpeciePayload, SpeciesListPayload, SwapiDetailParams, SwapiListParams } from "../../../types/swapi/api";
import { swapiGet } from "../client";
import { buildDetailQuery, buildListQuery } from "./utils";

export const species = {
  list: (paramsOrUrl?: SwapiListParams | string) => {
    if (typeof paramsOrUrl === "string") {
      return swapiGet<SpeciesListPayload>(paramsOrUrl);
    }
    return swapiGet<SpeciesListPayload>("species/", buildListQuery(paramsOrUrl));
  },
  detail: (id: string | number, params?: SwapiDetailParams) =>
    swapiGet<SpeciePayload>(`species/${id}/`, buildDetailQuery(params))
};
