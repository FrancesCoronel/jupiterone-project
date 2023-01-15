import BackgroundImage from "@/components/BackgroundImage";
import Content from "@/components/Content";
import CssBaseline from "@mui/material/CssBaseline";
import Grid from "@mui/material/Grid";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <link rel="icon" href="/favicon.png" />
        <meta content="width=device-width, initial-scale=1" name="viewport" />
        <meta
          name="description"
          content="Coding exercise completed by Frances Coronel"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          property="og:description"
          content="Coding exercise completed by Frances Coronel"
        />
        <meta property="og:image" content="/preview-image.png" />
        <meta property="og:title" content="JupiterOne Coding exercise" />
        <meta property="og:type" content="website" />
        <title>JupiterOne Coding exercise</title>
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
