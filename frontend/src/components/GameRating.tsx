import { IconButton, Stack, Typography } from "@mui/material";
import { Favorite } from "@mui/icons-material";

interface Props {
  likeCount: number;
}

const GameRating = ({ likeCount }: Props) => {
  return (
    <Stack direction="row" alignItems="center" spacing={0}>
      <IconButton color="error">
        <Favorite />
      </IconButton>
      <Typography variant="body2" sx={{ m: 0 }}>
        {likeCount ? Number(likeCount.toFixed(2)) : "-"}
      </Typography>
    </Stack>
  );
};

export default GameRating;
