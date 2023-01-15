import Grid from "@mui/material/Grid";

/**
 * using the Unsplash API to get a random image of space
 */
const BackgroundImage = () => {
  return (
    <Grid
      item
      sm={false}
      md={4}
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
