import { Breach } from "@/pages/api/breaches";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SentimentVeryDissatisfiedIcon from "@mui/icons-material/SentimentVeryDissatisfied";
import SentimentVerySatisfiedIcon from "@mui/icons-material/SentimentVerySatisfied";
import { CircularProgress, Typography } from "@mui/material";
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
  const [showLoading, setShowLoading] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // reset message
    setShowMessage(false);

    // show loading message
    setShowLoading(true);

    // check if any email is entered
    if (email === "") {
      setError("Please enter an email.");
      return;
    }

    // check email is valid with regex before proceeding
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

    if (!emailRegex.test(email)) {
      setError("Please enter a valid email.");
      return;
    }

    // make a request to the API
    try {
      const res = await fetch(`/api/breaches?email=${email}`);
      const breaches = await res.json();
      setBreaches(breaches);
      setShowMessage(true);
    } catch (err) {
      // show error message if API fails
      setError("Something went wrong with the API. Please try again.");
    }

    setShowLoading(false);
  };

  return (
    <>
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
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
          label="Email Address"
          name="email"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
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
      {showLoading && (
        <Box sx={{ mt: 4 }}>
          <Typography>Checking your email for pwns...</Typography>
          <CircularProgress color="secondary" />
        </Box>
      )}
      {showMessage && (
        <Box sx={{ mt: 4 }}>
          <BreachMessage breaches={breaches} />
        </Box>
      )}
    </>
  );
};

export default Form;
