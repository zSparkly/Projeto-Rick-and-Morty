const API_BASE_URL = "https://rickandmortyapi.com/api";

export type PaginatedInfo = {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
};

export type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
  origin: {
    name: string;
  };
};

export type Episode = {
  id: number;
  name: string;
  air_date: string;
  episode: string;
  characters: string[];
};

export type Location = {
  id: number;
  name: string;
  type: string;
  dimension: string;
};

type PaginatedResponse<T> = {
  info: PaginatedInfo;
  results: T[];
};

type CharacterSearchParams = {
  name?: string;
  status?: string;
  page?: number;
};

type EpisodeSearchParams = {
  page?: number;
};

type LocationSearchParams = {
  type?: string;
  page?: number;
};

async function fetchPaginated<T>(
  endpoint: string,
  params: Record<string, string> = {},
): Promise<PaginatedResponse<T>> {
  const searchParams = new URLSearchParams(params);
  const query = searchParams.toString();
  const url = `${API_BASE_URL}/${endpoint}${query ? `?${query}` : ""}`;
  const response = await fetch(url);

  if (response.status === 404) {
    return {
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    };
  }

  if (!response.ok) {
    throw new Error(`Falha ao buscar ${endpoint}`);
  }

  return (await response.json()) as PaginatedResponse<T>;
}

export async function fetchCharacters({
  name,
  status,
  page = 1,
}: CharacterSearchParams = {}): Promise<PaginatedResponse<Character>> {
  const params: Record<string, string> = {};

  if (name) {
    params.name = name;
  }

  if (status) {
    params.status = status;
  }

  if (page > 1) {
    params.page = String(page);
  }

  return fetchPaginated<Character>("character", params);
}

export async function fetchEpisodes({
  page = 1,
}: EpisodeSearchParams = {}): Promise<PaginatedResponse<Episode>> {
  const params: Record<string, string> = {};

  if (page > 1) {
    params.page = String(page);
  }

  return fetchPaginated<Episode>("episode", params);
}

export async function fetchAllEpisodes(): Promise<Episode[]> {
  const firstPage = await fetchEpisodes({ page: 1 });
  const allEpisodes = [...firstPage.results];

  for (let page = 2; page <= firstPage.info.pages; page += 1) {
    const data = await fetchEpisodes({ page });
    allEpisodes.push(...data.results);
  }

  return allEpisodes;
}

export async function fetchLocations({
  type,
  page = 1,
}: LocationSearchParams = {}): Promise<PaginatedResponse<Location>> {
  const params: Record<string, string> = {};

  if (type) {
    params.type = type;
  }

  if (page > 1) {
    params.page = String(page);
  }

  return fetchPaginated<Location>("location", params);
}
