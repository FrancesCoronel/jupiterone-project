import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SentimentVeryDissatisfiedIcon from "@mui/icons-material/SentimentVeryDissatisfied";
import SentimentVerySatisfiedIcon from "@mui/icons-material/SentimentVerySatisfied";
import { CircularProgress, Typography } from "@mui/material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import * as React from "react";
import Table, { Breach } from "./Table";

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
  const [email, setEmail] = React.useState<string>("");
  const [error, setError] = React.useState<string>("");
  const [breaches, setBreaches] = React.useState<Breach[]>([]);
  const [showMessage, setShowMessage] = React.useState<boolean>(false);
  const [showLoading, setShowLoading] = React.useState<boolean>(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    // prevent default form submission
    event.preventDefault();

    // reset states
    setShowLoading(false);
    setShowMessage(false);
    setError("");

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

    // show loading message
    setShowLoading(true);

    // make a request to the API with typed response
    const res = await fetch(`/api/breaches?email=${email}`);
    // get breaches from result
    const breaches = await res.json();

    // hide loading message
    setShowLoading(false);

    // catch any API error
    if (breaches.status) {
      let errorMessage = breaches.message;
      // show error message
      if (breaches.status === 400) {
        errorMessage =
          "bad request — the email does not comply with an acceptable format";
      } else if (breaches.status === 401) {
        errorMessage =
          "unauthorised request — either no API key was provided or it wasn't valid";
      } else if (breaches.status === 403) {
        errorMessage =
          "forbidden request — no user agent has been specified in the request";
      } else if (breaches.status === 404) {
        // set breaches to empty array
        setBreaches([]);
        // show message
        setShowMessage(true);
      } else if (breaches.status === 429) {
        errorMessage =
          "the rate limit has been exceeded since there's been too many requests in a short time";
      } else if (breaches.status === 503) {
        errorMessage =
          "service unavailable — usually returned by Cloudflare if the site is down";
      }
      setError(
        `There's an error with the API: ${errorMessage}. Please try again.`
      );
    } else {
      // set breaches
      setBreaches(breaches);
      // show message
      setShowMessage(true);
    }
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
          <Typography sx={{ mb: 2 }}>
            Checking your email for pwns...
          </Typography>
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
