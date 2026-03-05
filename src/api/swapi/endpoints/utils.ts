import type { SwapiDetailParams, SwapiListParams } from "../../../types/swapi/api";

export function buildListQuery(params: SwapiListParams = {}) {
  return {
    search: params.search?.trim() ? params.search.trim() : undefined,
    format: params.format === "wookiee" ? "wookiee" : undefined,
    page: params.page ? params.page : undefined
  };
}

export function buildDetailQuery(params: SwapiDetailParams = {}) {
  return {
    format: params.format === "wookiee" ? "wookiee" : undefined
  };
}
