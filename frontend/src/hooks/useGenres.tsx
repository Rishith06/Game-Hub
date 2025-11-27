import { useQuery } from "@tanstack/react-query";
import apiClient from "../services/apiClient";
import { Genre } from "../entities/Genre";

const apiclient = new apiClient<Genre>("/genres");

const useGenres = () => {
  return useQuery<Genre[]>({
    queryKey: ["genres"],
    queryFn: apiclient.getAll,
  });
};

export default useGenres;
