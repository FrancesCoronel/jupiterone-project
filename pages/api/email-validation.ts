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
    const apiKey = process.env.EMAIL_VALIDATION_API_KEY;
    const response = await axios.get(
      `https://emailvalidation.abstractapi.com/v1/?api_key=${apiKey}&email=${email}}`
    );
    res.status(200).json(response.data);
  } catch (error) {
    console.error(error);
    // res.status(error.status || 500).json({ message: error.message });
  }
}
