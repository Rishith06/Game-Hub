import { Grid } from "@mui/material";
import useGames from "../hooks/useGames";
import GameCard from "./GameCard";
import SkeletonCard from "./SkeletonCard";

const GamesGrid = () => {
  const { data, isLoading } = useGames();
  const skeletons = [1, 2, 3, 4, 5, 6, 7 , 8, 9, 10, 11, 12];
  return (
    <Grid container spacing={3} margin={3}>
      {isLoading &&
        skeletons.map((skeleton) => (
          <Grid key={skeleton} size={{ xs: 4, xl: 3 }}>
            <SkeletonCard />
          </Grid>
        ))}

      {data?.map((game) => (
        <Grid size={{ xs: 4, xl: 3 }} key={game.id}>
          <GameCard game={game}></GameCard>
        </Grid>
      ))}
    </Grid>
  );
};

export default GamesGrid;
