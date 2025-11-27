import { Cover } from "../hooks/useGames";
import { Platform } from "./Platform";

export interface Game {
  id: string;
  name: string;
  cover: Cover;
  platforms: Platform[];
  rating: number;
  slug: string;
  summary: string;
}
