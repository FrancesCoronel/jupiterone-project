import Form from "@/components/Form";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import Table from "./Table";

const Content = () => {
  return (
    <Grid
      item
      xs={12}
      sm={8}
      md={5}
      component={Paper}
      elevation={6}
      square
      container
      direction="column"
      justifyContent="center"
      alignItems="center"
    >
      <Box
        sx={{
          my: 8,
          mx: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Link
          href="https://jupiterone.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/jupiterone-logo.svg"
            alt="JupiterOne Logo"
            width={250}
            height={50}
            priority
          />
        </Link>
        <Typography component="h1" variant="h4" sx={{ mt: 1, mb: 5 }}>
          Have You Been Pwned?
        </Typography>
        <Form />
        <Table />
        <Box sx={{ mt: 5 }}>
          <Typography variant="body2" color="text.secondary" align="center">
            {"Copyright © "}
            <Link color="inherit" href="https://francescoronel.com">
              Frances Coronel
            </Link>{" "}
            {new Date().getFullYear()}
          </Typography>
        </Box>
      </Box>
    </Grid>
  );
};

export default Content;
