import { create } from "zustand";
import { GameQuery } from "./App";

interface gameQueryStore {
  gameQuery: GameQuery;
  setSearchText: (text: string | null) => void;
  setGenreId: (id: number | null) => void;
  setPlatformId: (id: number | null) => void;
  setSortBy: (text: string | null) => void;
}

const useGameQueryStore = create<gameQueryStore>((set) => ({
  gameQuery: {
    genreId: null,
    platformId: null,
    sort_by: null,
    search_by: null,
  },
  setSearchText: (text) =>
    set((store) => ({ gameQuery: { ...store.gameQuery, search_by: text } })),
  setGenreId: (id) =>
    set((store) => ({ gameQuery: { ...store.gameQuery, genreId: id } })),
  setPlatformId: (id) =>
    set((store) => ({ gameQuery: { ...store.gameQuery, platformId: id } })),
  setSortBy: (text) =>
    set((store) => ({ gameQuery: { ...store.gameQuery, sort_by: text } })),
}));

export default useGameQueryStore;
