import type { PeopleListPayload, PersonPayload, SwapiDetailParams, SwapiListParams } from "../../../types/swapi/api";
import { swapiGet } from "../client";
import { buildDetailQuery, buildListQuery } from "./utils";

export const people = {
  list: (params?: SwapiListParams) => swapiGet<PeopleListPayload>("people/", buildListQuery(params)),
  detail: (id: string | number, params?: SwapiDetailParams) =>
    swapiGet<PersonPayload>(`people/${id}/`, buildDetailQuery(params))
};
