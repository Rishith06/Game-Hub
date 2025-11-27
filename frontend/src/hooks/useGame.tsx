import { useQuery } from "@tanstack/react-query";
import { Game } from "../entities/Game";
import apiClient from "../services/apiClient";

const useGame = (slug: string) => {
  const apiclient = new apiClient<Game>("/games");

  return useQuery<Game>({
    queryKey: ["games", slug],
    queryFn: () => apiclient.get(slug),
  });
};

export default useGame;
