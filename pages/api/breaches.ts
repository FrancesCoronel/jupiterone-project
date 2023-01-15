// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";

// axios is a promise based HTTP client for the browser and node.js
import axios from "axios";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // get the email from the query string
  const { email } = req.query;

  // get the API key from the environment variables
  const apiKey = process.env.HAVEIBEENPWNED_API_KEY;

  // construct the API URL
  // truncateResponse=false is used to get the full response
  const apiURL = `https://haveibeenpwned.com/api/v3/breachedaccount/${email}?truncateResponse=false`;

  // use axios to make a request to the API
  const config = {
    method: "get",
    url: apiURL,
    headers: {
      "hibp-api-key": apiKey,
    },
  };

  axios(config)
    .then((response) => {
      console.info("/api/breaches - Success");
      console.log(apiURL);
      res.status(res.statusCode).json(response.data);
    })
    .catch((error) => {
      console.error("/api/breaches - Error");
      console.log(apiURL);
      res.status(res.statusCode).json(error);
    });
}
