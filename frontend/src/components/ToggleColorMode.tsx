import { createTheme, Stack, Switch, Typography, useColorScheme } from "@mui/material";



export default function ToggleColorMode() {
  const { mode, setMode } = useColorScheme();

  if (!mode) {
    return null;
  }
  return (
    <>
      <Stack direction="row" alignItems="center">
        <Switch
          checked={mode === "dark"}
          onChange={(e) =>
            mode == "light" ? setMode("dark") : setMode("light")
          }
        ></Switch>
        <Typography whiteSpace={"nowrap"}>Dark Mode</Typography>
      </Stack>
    </>
  );
}
