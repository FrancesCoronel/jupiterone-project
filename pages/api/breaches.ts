// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";
import axios from "axios";

export interface Breach {
  name: string; // A Pascal-cased name representing the breach which is unique across all other breaches. This value never changes and may be used to name dependent assets (such as images) but should not be shown directly to end users (see the "Title" attribute instead).
  title: string; // A descriptive title for the breach suitable for displaying to end users. It's unique across all breaches but individual values may change in the future (i.e. if another breach occurs against an organisation already in the system). If a stable value is required to reference the breach, refer to the "Name" attribute instead.
  domain: string; // The domain of the primary website the breach occurred on. This may be used for identifying other assets external systems may have for the site.
  breachDate: string; // The date (with no time) the breach originally occurred on in ISO 8601 format. This is not always accurate — frequently breaches are discovered and reported long after the original incident. Use this attribute as a guide only.
  addedDate: string; // The date (with no time) the breach was added to the system in ISO 8601 format.
  modifiedDate: string; // The date (with no time) the breach was last modified in ISO 8601 format.
  pwnCount: number; // The number of accounts that were compromised in the breach. This value is only present if the breach is "verified".
  description: string; // Contains an overview of the breach represented in HTML markup. The description may include markup such as emphasis and strong tags as well as hyperlinks.
  logoPath: string; // The path to the logo for the organisation that was breached. This is a relative path and should be prefixed with the base URL of the API (https://haveibeenpwned.com/api/v3) to form a valid URL.
  dataClasses: string[]; // An array of strings representing the data classes that were compromised in the breach. This is only present if the breach is "verified".
  isVerified: boolean; // Indicates that the breach is considered unverified. An unverified breach may not have been hacked from the indicated website. An unverified breach is still loaded into HIBP when there's sufficient confidence that a significant portion of the data is legitimate.
  isFabricated: boolean; // Indicates that the breach is considered fabricated. A fabricated breach is unlikely to have been hacked from the indicated website and usually contains a large amount of manufactured data. However, it still contains legitimate email addresses and asserts that the account owners were compromised in the alleged breach.
  isSensitive: boolean; // Indicates if the breach is considered sensitive. The public API will not return any accounts for a breach flagged as sensitive.
  isRetired: boolean; // Indicates if the breach has been retired. This data has been permanently removed and will not be returned by the API.
  isSpamList: boolean; // Indicates if the breach is considered a spam list. This flag has no impact on any other attributes but it means that the data has not come as a result of a security compromise.
  isMalware: boolean; // Indicates if the breach is sourced from malware. This flag has no impact on any other attributes, it merely flags that the data was sourced from a malware campaign rather than a security compromise of an online service.
  LogoPath: string; // A URI that specifies where a logo for the breached service can be found. Logos are always in PNG format
}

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
  const { email } = req.query;
  const apiKey = process.env.HAVEIBEENPWNED_API_KEY;
  const apiURL = `https://haveibeenpwned.com/api/v3/breachedaccount/${email}`;
  const config = {
    method: "get",
    url: apiURL,
    headers: {
      "hibp-api-key": apiKey,
    },
  };
  axios(config)
    .then(function (response) {
      console.log(JSON.stringify(response.data));
    })
    .catch(function (error) {
      console.log(error);
    });
}
