import { useQuery } from "@tanstack/react-query";
import { Game } from "../entities/Game";
import apiClient from "../services/apiClient";
import useGameQueryStore from "../store";

export interface Cover {
  url: string;
}

const useGames = () => {
  const gameQuery = useGameQueryStore((s) => s.gameQuery);
  const genreId = gameQuery.genreId;
  const platformId = gameQuery.platformId;
  const sort_by = gameQuery.sort_by;
  const search_by = gameQuery.search_by;

  let url = "http://127.0.0.1:8000/api/games/";
  const params = [];

  if (genreId) params.push(`genre=${genreId}`);

  if (platformId) params.push(`platform=${platformId}`);

  if (sort_by) params.push(`sort_by=${sort_by}`);

  if (search_by) params.push(`search_by=${search_by}`);

  // if (genre || platform || sort_by)
  // params.push("cache=false");

  if (params.length > 0) url += `?${params.join("&")}`;
  const apiclient = new apiClient<Game>(url);
  console.log(url);
  return useQuery<Game[]>({
    queryKey: ["games", { genreId, platformId, sort_by, search_by }],
    queryFn: () => apiclient.getAll(),
  });
};

export default useGames;
