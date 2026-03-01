import type { SpeciePayload, SpeciesListPayload, SwapiDetailParams, SwapiListParams } from "../../../types/swapi/api";
import { swapiGet } from "../client";
import { buildDetailQuery, buildListQuery } from "./utils";

export const species = {
  list: (params?: SwapiListParams) => swapiGet<SpeciesListPayload>("species/", buildListQuery(params)),
  detail: (id: string | number, params?: SwapiDetailParams) =>
    swapiGet<SpeciePayload>(`species/${id}/`, buildDetailQuery(params))
};
