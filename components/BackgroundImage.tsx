import Grid from "@mui/material/Grid";

const BackgroundImage = () => {
  return (
    <Grid
      item
      sm={false}
      md={4}
      lg={6}
      sx={{
        backgroundImage: "url(https://source.unsplash.com/random/?space)",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    />
  );
};

export default BackgroundImage;
