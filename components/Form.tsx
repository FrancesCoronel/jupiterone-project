import { Container, FormHelperText } from "@mui/material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import * as React from "react";

const Form = () => {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState("");
  const [breaches, setBreaches] = React.useState([]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // check email is valid with regex before proceeding
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

    if (!emailRegex.test(email)) {
      setError("Invalid email address");
      return;
    }

    try {
      const res = await fetch(`/api/breaches?email=${email}`);
      const breaches = await res.json();
      setBreaches(breaches);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Box component="form" noValidate onSubmit={handleSubmit}>
      <TextField
        autoComplete="email"
        autoFocus
        fullWidth
        id="email"
        label="Enter your email"
        name="email"
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
        type="email"
        value={email}
      />
      {error && (
        <FormHelperText>
          Oops! something went wrong, please try again later.
          {error}
        </FormHelperText>
      )}
      <Button fullWidth type="submit" variant="contained" sx={{ mt: 1, mb: 2 }}>
        Check email
      </Button>
      <Container>{breaches}</Container>
    </Box>
  );
};

export default Form;
