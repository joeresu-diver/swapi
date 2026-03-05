import type {FilmListPayload, FilmPayload, SwapiDetailParams, SwapiListParams} from "../../../types/swapi/api";
import { swapiGet } from "../client";
import {buildDetailQuery, buildListQuery} from "./utils";

export const films = {
  list: (paramsOrUrl?: SwapiListParams | string) => {
    if (typeof paramsOrUrl === "string") {
      return swapiGet<FilmListPayload>(paramsOrUrl);
    }
    return swapiGet<FilmListPayload>("films/", buildListQuery(paramsOrUrl));
  },
  detail: (id: string | number, params?: SwapiDetailParams) =>
    swapiGet<FilmPayload>(`films/${id}/`, buildDetailQuery(params))
};
