import { Stack, Typography } from "@mui/material";
import logo from "../assets/react.svg";
import SearchBar from "./SearchBar";
import ToggleColorMode from "./ToggleColorMode";

const Navbar = () => {
  return (
    <Stack
      direction="row"
      spacing={3}
      margin={2}
      justifyContent={"space-between"}
      alignItems="center"
    >
      <Stack direction="row" spacing={2} alignItems="center">
      <img src={logo} alt="My image" style={{ borderRadius: "8px" }} />
      <Typography variant="h6">Game Hub</Typography>
      </Stack>
      <SearchBar />
      {/* <ToggleColorMode /> */}
    </Stack>
  );
};

export default Navbar;
