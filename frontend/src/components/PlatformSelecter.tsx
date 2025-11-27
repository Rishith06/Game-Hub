import { MenuItem, Select } from "@mui/material";
import usePlatforms from "../hooks/usePlatforms";
import useGameQueryStore from "../store";

const PlatformSelecter = () => {
  const setSelectedPlatformId = useGameQueryStore(s => s.setPlatformId)
  const {data , isLoading} = usePlatforms();
  return (
    <Select
      size="small"
      // sx={{ marginLeft:3, width: 150 }}
      sx={{width: 150 }}
      defaultValue={1}
      onChange={(event) => {
        const id = Number(event.target.value);
        if (id===1) setSelectedPlatformId(null);
        const platform = data?.find((p) => p.id === id);
        if (platform) {
          setSelectedPlatformId(platform.id);
        }
      }}
    >
      <MenuItem key={1} divider value={1}>All</MenuItem>
      {data?.map((platform) => (
        <MenuItem key={platform.id} divider value={platform.id}>{platform.name}</MenuItem>
      ))}
    </Select>
  );
};

export default PlatformSelecter;
