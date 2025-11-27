import React, { useState } from "react";
import { useParams } from "react-router-dom";
import useGame from "../hooks/useGame";
import NoImage from "../assets/No-Image-Placeholder.svg";
import { Button } from "@mui/material";
import ExpandableText from "../components/ExpandableText";
import useVideo from "../hooks/useVideo";

const GameDetailPage = () => {
  const { slug } = useParams();
  const [expanded, setExpanded] = useState(false);

  const { data: game, isLoading, isError } = useGame(slug!);
  const { data: vid, isLoading: vidLoading, isError: vidError } = useVideo(game?.id);
  // let first = "";
  // let videoUrl = "" 
  // if (vid != undefined) {
  //   first = vid[0].video_id;
  //   console.log(first)
  //   videoUrl = first ? `https://www.youtube.com/embed/${first}` : '';
  //   console.log(videoUrl)
  // }
  
  const firstVideoId = vid?.length ? vid[0]?.video_id ?? "" : "";
  const videoUrl = firstVideoId ? `https://www.youtube.com/embed/${firstVideoId}` : "";

  const url = game?.cover?.url
    ? `https:${game.cover.url.replace("t_thumb", "t_cover_big")}`
    : NoImage;


  return (
    <>
      <img src={url}></img>
      {isLoading && <h1>Loading...</h1>}
      <h1>{game?.name}</h1>
      <ExpandableText>{game?.summary}</ExpandableText>
      {videoUrl ? (videoUrl && <iframe
        width="720"
        height="480"
        src={videoUrl}
        title="Game Video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />) : <span>
              <h2 style={{border: "2px solid white" , width:"30rem" , height:"20rem", textAlign:"center"}}>No video available</h2>
            </span>
        } 
     </>
  );
};

export default GameDetailPage;
