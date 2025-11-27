import { Button } from "@mui/material";
import React, { useState } from "react";

interface Props {
  children?: string;
}

const ExpandableText = ({ children = "" }: Props) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <p>
      {expanded ? children : children.substring(0, 85 )}{" "}
      <Button variant="contained" size="small" onClick={() => setExpanded(!expanded)}>
        {expanded ? "Show Less" : "Show More"}
      </Button>{" "}
    </p>
  );
};

export default ExpandableText;
