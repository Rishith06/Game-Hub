import {
  DesktopWindows,
  SportsEsports,
  Apple,
  QuestionMark,
} from "@mui/icons-material";
import { Stack } from "@mui/material";
import { Platform } from "../entities/Platform";
import React from "react";

interface Props {
  platforms: Platform[];
}

const PlatformStack = ({ platforms }: Props) => {
  const logos: Record<number, React.ElementType> = {
    6: DesktopWindows, // PC (Microsoft Windows)
    167: SportsEsports, // PS5
    48: SportsEsports, // PS4
    169: SportsEsports, // xbox seeries x/s
    49: SportsEsports, // xbox seeries one
    130: SportsEsports, // nintendo switch
    14: Apple, // Mac OS
  };
  if (!platforms || platforms.length === 0)
    return (
      <Stack direction="row" sx={{ m: 1 }}>
        <QuestionMark fontSize="small" />
      </Stack>
    );

  return (
    <Stack
      direction="row"
      spacing={1}
      justifyContent="flex-start"
      alignItems="center"
      sx={{ m: 1 }}
    >
      {platforms.map((platform) => {
        let Logo = logos[platform.id];
        return Logo ? (
          <Logo fontSize="small" key={platform.id} />
        ) : (
          // <QuestionMark fontSize="small" key={platform.id} />
            null
        );

        
      })}
    </Stack>
  );
};

export default PlatformStack;
