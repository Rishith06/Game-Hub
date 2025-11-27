import { MenuItem, Select } from "@mui/material";
import useGameQueryStore from "../store";

const SortSelector = () => {
  const sortBy = useGameQueryStore(s => s.gameQuery.sort_by)
  const setSortBy = useGameQueryStore(s => s.setSortBy)
  
  const sortOrders = [
    { value: "relevance", label: "Relevance" },
    { value: "name", label: "Name" },
    { value: "first_release_date", label: "Release Date" },
    { value: "popularity", label: "Popularity" },
    { value: "rating", label: "Average Rating" },
  ];

  return (
    <Select value={sortBy ?? "relevance"} size="small" sx={{ marginLeft: 3, width: 150 }}
    onChange={(event) => {
        const str = event.target.value;
        setSortBy(str === "relevance" ? null : str);
    }}>
      {sortOrders.map((order) => (
        <MenuItem value={order.value} key={order.value}>{order.label}</MenuItem>
      ))}
    </Select>
  );
};

export default SortSelector;
