import { Box, Grid } from "@mui/material";
import "./App.css";
import GameHeading from "./components/GameHeading";
import GamesGrid from "./components/GamesGrid";
import GenreList from "./components/GenreList";
import Navbar from "./components/Navbar";
import PlatformSelecter from "./components/PlatformSelecter";
import SortSelector from "./components/SortSelector";
import { Outlet } from "react-router-dom";

export interface GameQuery {
  genreId: number | null;
  platformId: number | null;
  sort_by: string | null;
  search_by: string | null;
}

function App() {
  return (
    <>
      <Grid container rowSpacing={2}>
        {/* <Grid size={12}>
          <Navbar/>
        </Grid> */}
        <Grid size={3} display={{ xs: "none", md: "block" }}>
          <GenreList/>
        </Grid>
        <Grid size={{ xs: 12, md: 9 }}>
          <Box marginLeft={3}>
            <GameHeading/>
            <PlatformSelecter/>
            <SortSelector/>
          </Box>
          <GamesGrid/>
        </Grid>
      </Grid>
      
    </>
  );
}

export default App;
