import { Breach } from "@/pages/api/breaches";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SentimentVeryDissatisfiedIcon from "@mui/icons-material/SentimentVeryDissatisfied";
import SentimentVerySatisfiedIcon from "@mui/icons-material/SentimentVerySatisfied";
import { Typography } from "@mui/material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import * as React from "react";
import Table from "./Table";

const BreachMessage = (props: { breaches: Breach[] }) => {
  const breaches = props.breaches;
  const numBreaches = breaches.length;
  if (numBreaches > 0) {
    return (
      <>
        <Box>
          <SentimentVeryDissatisfiedIcon />
          <Typography>
            You have been pwned{" "}
            <strong>
              {numBreaches} {numBreaches === 1 ? "time" : "times"}
            </strong>
            .
          </Typography>
          <Typography>
            Below is a list of all the company breaches your email has been
            exposed in.
          </Typography>
        </Box>
        <Box sx={{ mt: 2 }}>
          <Table data={breaches} />
        </Box>
      </>
    );
  } else {
    return (
      <Box>
        <SentimentVerySatisfiedIcon />
        <Typography>You have not been pwned. You can rest easy now.</Typography>
      </Box>
    );
  }
};

const Form = () => {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState("");
  const [breaches, setBreaches] = React.useState([]);
  const [showMessage, setShowMessage] = React.useState(false);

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
      setShowMessage(true);
    } catch (err) {
      setError("Something went wrong with the API. Please try again.");
    }
  };

  return (
    <>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          maxWidth: "500px",
          margin: "0 auto",
        }}
      >
        <TextField
          autoComplete="email"
          autoFocus
          error={error !== ""}
          fullWidth
          helperText={error}
          id="email"
          label="Enter your email"
          name="email"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
          type="email"
          value={email}
        />
        <Button
          fullWidth
          startIcon={<CheckCircleIcon />}
          sx={{ mt: 1 }}
          type="submit"
          variant="contained"
        >
          Check email
        </Button>
      </Box>
      {showMessage && (
        <Box sx={{ mt: 4 }}>
          <BreachMessage breaches={breaches} />
        </Box>
      )}
    </>
  );
};

export default Form;
