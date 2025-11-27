import { Typography } from "@mui/material";
import useGenres from "../hooks/useGenres";
import usePlatforms from "../hooks/usePlatforms";
import useGameQueryStore from "../store";

const GameHeading = () => {
  const selectedGenreId = useGameQueryStore(s => s.gameQuery.genreId)
  const selectedPlatformId = useGameQueryStore(s => s.gameQuery.platformId)

  const { data: genreData, isLoading: isGenreLoading } = useGenres();
  const { data: platformData, isLoading: isPlatformLoading } = usePlatforms();
  const genre = genreData?.find((obj: any) => obj.id === selectedGenreId);
  const platform = platformData?.find((obj: any) => obj.id === selectedPlatformId);
  
  
  return (
    <Typography variant="h2" marginBottom={2}>
      {platform?.name} {genre?.name} Games
    </Typography>
  );
};

export default GameHeading;
