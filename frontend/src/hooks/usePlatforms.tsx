import { useQuery } from "@tanstack/react-query";
import apiClient from "../services/apiClient";
import { Platform } from "../entities/Platform";

const apiclient = new apiClient<Platform>("/platforms");

const usePlatforms = () => {
  return useQuery<Platform[]>({
    queryKey: ["platforms"],
    queryFn: apiclient.getAll,
  });
};

export default usePlatforms;
