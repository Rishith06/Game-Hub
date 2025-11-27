import { Card, CardContent, CardMedia, Typography } from "@mui/material";

import NoImage from "../assets/No-Image-Placeholder.svg";
import PlatformStack from "./PlatformStack";

import { useNavigate } from "react-router-dom";
import { Game } from "../entities/Game";
import GameRating from "./GameRating";
interface Props {
  game: Game;
}

const GameCard = ({ game }: Props) => {
  const navigate = useNavigate();
  return (
    <Card
      variant="outlined"
      onClick={() => {
        const s = game.slug;
        console.log(s);
        navigate(s);
      }}
      sx={{
        transition: "transform 0.25s ease",
        "&:hover": {
          transform: "scale(1.05)",
        },
        borderRadius: 7,
        overflow: "hidden",
        backgroundColor: (theme) =>
          theme.palette.mode === "dark"
            ? theme.palette.grey[900]
            : "transparent",
      }}
    >
      <CardMedia
        component="img"
        alt={game.name}
        image={
          game.cover?.url
            ? `https:${game.cover.url.replace("t_thumb", "t_cover_big")}`
            : NoImage
        }
      />
      <CardContent sx={{ p: "0 !important" }}>
        {
          <>
            <PlatformStack platforms={game.platforms} />
            <Typography variant="subtitle1" sx={{ textAlign: "center" }}>
              {game.name.substring(0, 20)}
            </Typography>
            <GameRating likeCount={game.rating}></GameRating>
            {/* {console.log(game.rating)} */}
          </>
        }
      </CardContent>
    </Card>
  );
};

export default GameCard;
