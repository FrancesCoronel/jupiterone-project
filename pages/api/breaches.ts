// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";
import axios from "axios";

type Response = {
  name: string;
  title: string;
  message: string;
};

type Message = {
  message: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Response | Message>
) {
  try {
    const { email } = req.query;
    const apiKey = process.env.HAVEIBEENPWNED_API_KEY;
    const apiURL = `https://haveibeenpwned.com/api/v3/breachedaccount/${email}`;
    const config = {
      method: "get",
      url: "https://haveibeenpwned.com/api/v3/breaches/${email}",
      headers: {
        "hibp-api-key": apiKey,
      },
    };
    res.status(200).json(response.data);
  } catch (error) {
    console.error(error);
    // res.status(error.status || 500).json({ message: error.message });
  }
}

axios(config)
  .then(function (response) {
    console.log(JSON.stringify(response.data));
  })
  .catch(function (error) {
    console.log(error);
  });
