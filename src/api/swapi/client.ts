import axios from "axios";

const BASE_URL = "https://swapi.dev/api/";

const swapiHttpClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000
});

export type QueryValue = string | number | boolean | undefined;
export type QueryRecord = Record<string, QueryValue>;

function compactQuery(query: QueryRecord): Record<string, string | number | boolean> {
  return Object.fromEntries(
    Object.entries(query).filter((entry): entry is [string, string | number | boolean] => entry[1] !== undefined)
  );
}

export async function swapiGet<T>(path: string, query: QueryRecord = {}): Promise<T> {
  const response = await swapiHttpClient.get<T>(path, {
    params: compactQuery(query)
  });

  return response.data;
}
