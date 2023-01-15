import Form from "@/components/Form";
import { Container } from "@mui/material";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Image from "next/image";

const Content = () => {
  return (
    <Grid
      item
      sm={12}
      md={8}
      lg={6}
      component={Paper}
      elevation={6}
      square
      container
      direction="column"
      justifyContent="center"
      alignItems="center"
    >
      <Container
        sx={{
          my: 8,
          mx: 8,
          maxWidth: "95%",
          width: "90%",
          textAlign: "center",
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
        <Typography
          component="h1"
          variant="h3"
          sx={{ mt: 2, mb: 1, fontWeight: "bold" }}
        >
          Have You Been Pwned?
        </Typography>
        <Typography sx={{ mt: 1, mb: 5 }}>
          Check if your email address has been compromised in a data breach.
        </Typography>
        <Form />
        <Box sx={{ mt: 5 }}>
          <Typography variant="body2" color="text.secondary" align="center">
            {"Created by "}
            <Link
              href="https://francescoronel.com"
              target="_blank"
              color="secondary"
            >
              Frances Coronel
            </Link>{" "}
            with 💛
          </Typography>
        </Box>
      </Container>
    </Grid>
  );
};

export default Content;
