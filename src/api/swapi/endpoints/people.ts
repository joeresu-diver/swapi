import type { PeopleListPayload, PersonPayload, SwapiDetailParams, SwapiListParams } from "../../../types/swapi/api";
import { swapiGet } from "../client";
import { buildDetailQuery, buildListQuery } from "./utils";

export const people = {
  list: (paramsOrUrl?: SwapiListParams | string) => {
    if (typeof paramsOrUrl === "string") {
      return swapiGet<PeopleListPayload>(paramsOrUrl);
    }
    return swapiGet<PeopleListPayload>("people/", buildListQuery(paramsOrUrl));
  },
  detail: (id: string | number, params?: SwapiDetailParams) =>
    swapiGet<PersonPayload>(`people/${id}/`, buildDetailQuery(params))
};
