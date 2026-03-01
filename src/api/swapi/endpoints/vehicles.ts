import type { SwapiDetailParams, SwapiListParams, VehiclePayload, VehiclesListPayload } from "../../../types/swapi/api";
import { swapiGet } from "../client";
import { buildDetailQuery, buildListQuery } from "./utils";

export const vehicles = {
  list: (params?: SwapiListParams) => swapiGet<VehiclesListPayload>("vehicles/", buildListQuery(params)),
  detail: (id: string | number, params?: SwapiDetailParams) =>
    swapiGet<VehiclePayload>(`vehicles/${id}/`, buildDetailQuery(params))
};
