import { Box, TextField } from "@mui/material";
import { useRef } from "react";
import useGameQueryStore from "../store";

const SearchBar = () => {
  const setSearchText = useGameQueryStore((s) => s.setSearchText);

  const ref = useRef<HTMLInputElement>(null);
  return (
    <Box
      component="form"
      onSubmit={(event) => {
        event.preventDefault();
        if (ref.current) setSearchText(ref.current.value);
      }}
      sx={{ width: "80%", marginRight: 4 }}
    >
      <TextField
        inputRef={ref}
        id="outlined-basic"
        placeholder="Search"
        variant="outlined"
        fullWidth
      />
    </Box>
  );
};

export default SearchBar;
