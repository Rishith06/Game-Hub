import {
  Divider,
  LinearProgress,
  List,
  ListItemButton,
  Typography,
} from "@mui/material";
import useGenres from "../hooks/useGenres";
import { Genre } from "../entities/Genre";
import useGameQueryStore from "../store";

const GenreList = () => {
  const { data, isLoading } = useGenres();

  const selectedGenreId = useGameQueryStore((s) => s.gameQuery.genreId);
  const setSelectedGenreId = useGameQueryStore((s) => s.setGenreId);

  const allGenres: Genre = { id: 0, name: "All Genres" };
  if (isLoading) {
    return <LinearProgress sx={{ margin: 3 }}></LinearProgress>;
  }
  return (
    <>
      <Typography variant="h4" marginLeft={2}>
        Genres
      </Typography>
      <List>
        {[allGenres, ...(data ?? [])].map((genre) => (
          <div key={genre.id}>
            <ListItemButton
              sx={{
                borderLeft:
                  (genre.id === 0 && selectedGenreId === null) ||
                  genre.id === selectedGenreId
                    ? "4px solid"
                    : "4px solid transparent",
              }}
              onClick={() =>
                setSelectedGenreId(genre.id === 0 ? null : genre.id)
              }
            >
              {genre.name}
            </ListItemButton>
            <Divider />
          </div>
        ))}
      </List>
    </>
  );
};

export default GenreList;
