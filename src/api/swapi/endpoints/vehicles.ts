import type { SwapiDetailParams, SwapiListParams, VehiclePayload, VehiclesListPayload } from "../../../types/swapi/api";
import { swapiGet } from "../client";
import { buildDetailQuery, buildListQuery } from "./utils";

export const vehicles = {
  list: (paramsOrUrl?: SwapiListParams | string) => {
    if (typeof paramsOrUrl === "string") {
      return swapiGet<VehiclesListPayload>(paramsOrUrl);
    }
    return swapiGet<VehiclesListPayload>("vehicles/", buildListQuery(paramsOrUrl));
  },
  detail: (id: string | number, params?: SwapiDetailParams) =>
    swapiGet<VehiclePayload>(`vehicles/${id}/`, buildDetailQuery(params))
};
