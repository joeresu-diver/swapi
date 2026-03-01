import type {FilmListPayload, PersonPayload, SwapiDetailParams, SwapiListParams} from "../../../types/swapi/api";
import { swapiGet } from "../client";
import {buildDetailQuery, buildListQuery} from "./utils";

export const films = {
  list: (params?: SwapiListParams) => swapiGet<FilmListPayload>("films/", buildListQuery(params)),
  detail: (id: string | number, params?: SwapiDetailParams) =>
    swapiGet<PersonPayload>(`films/${id}/`, buildDetailQuery(params))
};
