import { Card, CardContent, Skeleton } from "@mui/material";

const SkeletonCard = () => {
  return (
    <>
      <Card
        variant="outlined"
        sx={{
          borderRadius: 7,
          overflow: "hidden",
          backgroundColor: (theme) =>
            theme.palette.mode === "dark"
              ? theme.palette.grey[900]
              : "transparent",
        }}
      >
        <CardContent>
          <Skeleton variant="rectangular" height={300} />
          <Skeleton variant="text" sx={{ mt: 2 }} />
          <Skeleton variant="text" width="60%" />{" "}
        </CardContent>
      </Card>
    </>
  );
};

export default SkeletonCard;
