import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { FormHelperText } from "@mui/material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import * as React from "react";
import Table from "./Table";

const Form = () => {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState("");
  const [breaches, setBreaches] = React.useState([]);
  const [showBreaches, setShowBreaches] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // check email is valid with regex before proceeding
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

    if (email === "") {
      setError("Please enter an email.");
      return;
    }

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email.");
      return;
    }

    try {
      const res = await fetch(`/api/breaches?email=${email}`);
      const breaches = await res.json();
      setBreaches(breaches);
      setShowBreaches(true);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Box
        component="form"
        noValidate
        onSubmit={handleSubmit}
        sx={{
          maxWidth: "500px",
          margin: "0 auto",
        }}
      >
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
          error={error !== ""}
          helperText={error}
        />
        <Button
          fullWidth
          startIcon={<CheckCircleIcon />}
          type="submit"
          variant="contained"
          sx={{ mt: 1 }}
        >
          Check email
        </Button>
      </Box>
      {showBreaches && (
        <Box sx={{ mt: 2 }}>
          <Table data={breaches} />
        </Box>
      )}
    </>
  );
};

export default Form;
