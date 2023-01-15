// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";

// axios is a promise based HTTP client for the browser and node.js
import axios from "axios";

/**
 * Breach object
 * taken from https://haveibeenpwned.com/API/v3#BreachesForAccount
 */
export interface Breach {
  Name: string; // A Pascal-cased name representing the breach which is unique across all other breaches. This value never changes and may be used to name dependent assets (such as images) but should not be shown directly to end users (see the "Title" attribute instead).
  Title: string; // A descriptive title for the breach suitable for displaying to end users. It's unique across all breaches but individual values may change in the future (i.e. if another breach occurs against an organisation already in the system). If a stable value is required to reference the breach, refer to the "Name" attribute instead.
  Domain: string; // The domain of the primary website the breach occurred on. This may be used for identifying other assets external systems may have for the site.
  BreachDate: string; // The date (with no time) the breach originally occurred on in ISO 8601 format. This is not always accurate — frequently breaches are discovered and reported long after the original incident. Use this attribute as a guide only.
  AddedDate: string; // The date (with no time) the breach was added to the system in ISO 8601 format.
  ModifiedDate: string; // The date (with no time) the breach was last modified in ISO 8601 format.
  PwnCount: number; // The number of accounts that were compromised in the breach. This value is only present if the breach is "verified".
  Description: string; // Contains an overview of the breach represented in HTML markup. The description may include markup such as emphasis and strong tags as well as hyperlinks.
  DataClasses: string[]; // An array of strings representing the data classes that were compromised in the breach. This is only present if the breach is "verified".
  IsVerified: boolean; // Indicates that the breach is considered unverified. An unverified breach may not have been hacked from the indicated website. An unverified breach is still loaded into HIBP when there's sufficient confidence that a significant portion of the data is legitimate.
  IsFabricated: boolean; // Indicates that the breach is considered fabricated. A fabricated breach is unlikely to have been hacked from the indicated website and usually contains a large amount of manufactured data. However, it still contains legitimate email addresses and asserts that the account owners were compromised in the alleged breach.
  IsSensitive: boolean; // Indicates if the breach is considered sensitive. The public API will not return any accounts for a breach flagged as sensitive.
  IsRetired: boolean; // Indicates if the breach has been retired. This data has been permanently removed and will not be returned by the API.
  IsSpamList: boolean; // Indicates if the breach is considered a spam list. This flag has no impact on any other attributes but it means that the data has not come as a result of a security compromise.
  IsMalware: boolean; // Indicates if the breach is sourced from malware. This flag has no impact on any other attributes, it merely flags that the data was sourced from a malware campaign rather than a security compromise of an online service.
  LogoPath: string; // A URI that specifies where a logo for the breached service can be found. Logos are always in PNG format
}

type Message = {
  message: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Breach | Message>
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
      console.log(JSON.stringify(response.data));
      res.status(200).json(response.data);
    })
    .catch((error) => {
      console.info("/api/breaches - Error");
      console.log(error.message);
      res.status(200).json({ message: error.message });
    });
}
