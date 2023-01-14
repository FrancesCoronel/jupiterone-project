import BackgroundImage from "@/components/BackgroundImage";
import Content from "@/components/Content";
import CssBaseline from "@mui/material/CssBaseline";
import Grid from "@mui/material/Grid";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>JupiterOne Coding exercise</title>
        <meta
          name="description"
          content="Coding exercise completed by Frances Coronel"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.png" />
      </Head>
      <main>
        <Grid container component="main" sx={{ height: "100vh" }}>
          <CssBaseline />
          <Content />
          <BackgroundImage />
        </Grid>
      </main>
    </>
  );
}
