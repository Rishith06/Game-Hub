import { useQuery } from "@tanstack/react-query";
import { Game } from "../entities/Game";
import apiClient from "../services/apiClient";
import { Video } from "../entities/Video";

const useVideo = (game_id: string | undefined) => {
  const apiclient = new apiClient<Video>(`/games/${game_id}/video`);

  return useQuery<Video[]>({
    queryKey: ["videos", game_id],
    queryFn: () => apiclient.getAll(),
    enabled: !!game_id,  // only run when game_id is truthy
  });
};

export default useVideo;
