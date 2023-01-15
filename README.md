# JupiterOne Coding Exercise

Coding Exercise for JupiterOne 🪐️

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

→ Check it out at [jupiterone.vercel.app](https://jupiterone.vercel.app/)

![Preview](public/preview-image.png)

## Prompt for Coding Exercise

### User Story

As a user, I want to be able to see if my username & password has been compromised in any security breaches. If it has been compromised, I should be able to see the details regarding where/when it was compromised.

### Implementation Requirements

[haveibeenpwned.com](https://haveibeenpwned.com/API/v3) temporary API key: `11a561d02d894b5ba7239d6d1500e73a`

### Technology Requirements

- [x] NodeJS the server
- [x] React is used for the client

Next.js is a framework for building web applications that allows developers to use React components on the frontend and Node.js on the backend, making it easy to build server-rendered React applications. Next.js uses a file-system based routing, which means that the application routing is determined by the file structure of the project. When a user requests a page, Next.js will look for a corresponding file in the pages directory and use that file to render the page on the server side. The rendered HTML is then sent to the client, where React takes over and hydrate the pages. This allows for faster initial load times and improved SEO.

### User Interface

- [x] Create a form with a single field for inputting an email address
- [x] The form should verify that it is a correct email address
- [x] Upon submitting the form, the email should be sent to the local server
- [x] The client should make a request to the local server's /breaches endpoint and send it the email via a query param.
- [x] When the server responds with the breaches, it should display the results in a sortable and searchable table.
  - We want to see you implement your own solution for the sortable/searchable table, please don't reach for a 3rd party library to implement this

### Backend

- [x] Make a simple server using a framework like Express or Koa
- [x] The server should expose an endpoint for /breaches that takes a query param of an email address
- [x] When a request is received at /breaches, it should retrieve a list of all breaches that the email has been involved in using the haveibeenpwned API and return that data to the client.

#### If Interviewing For a Senior Position

- [x] Deploy the code challenge to the open web so it can be viewed/interacted with from a URL

### Bonus

- [x] Deploy the UI and server to the public web (x2 bonus points if you use terraform to do this)
- [x] Use Material UI for the user interface components
- [ ] Use Apollo GraphQL for serving/querying the backend for the data

Be creative and have fun with this challenge!

## Getting Started

### Node Version

Make sure to use the right Node version.

```bash
❯ node --version
v19.4.0
```

### Local Development

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Making Updates

You can start editing the page by modifying `pages/index.tsx`.

The page auto-updates as you edit the file.

## API Routes

The `pages/api` directory is mapped to `/api/*`.

Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

## Preview of Different Scenarios

Here are some screenshots showcasing how the app looks in different scenarios.

### Initial

![initial](public/preview-image.png)

### Email pwned

![email pwned](readme-images/email-pwned.png)

### Email not pwned

![email not pwned](readme-images/email-not-pwned.png)

### API Error

![API error](readme-images/api-error.png)

## Testing

To test the different pwned scenarios, you can use the test emails below.

| Test Email                                              | Description                                                                                                                            |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| account-exists@hibp-integration-tests.com               | Returns one breach and one paste.                                                                                                      |
| multiple-breaches@hibp-integration-tests.com            | Returns three breaches.                                                                                                                |
| not-active-and-active-breach@hibp-integration-tests.com | Returns one breach being "Adobe". An inactive breach also exists against this account in the underlying data structure.                |
| not-active-breach@hibp-integration-tests.com            | Returns no breaches. An inactive data breach also exists against this account in the underlying data structure.                        |
| opt-out@hibp-integration-tests.com                      | Returns no breaches and no pastes. This account is opted-out of both pastes and breaches in the underlying data structure.             |
| opt-out-breach@hibp-integration-tests.com               | Returns no breaches and no pastes. This account is opted-out of breaches in the underlying data structure.                             |
| paste-sensitive-breach@hibp-integration-tests.com       | Returns no breaches and one paste. A sensitive breach exists against this account in the underlying data structure.                    |
| permanent-opt-out@hibp-integration-tests.com            | Returns no breaches and no pastes. This account is permanently opted-out of both breaches and pastes in the underlying data structure. |
| sensitive-and-other-breaches@hibp-integration-tests.com | Returns two non-sensitive breaches and no pastes. A sensitive breach exists against this account in the underlying data structure.     |
| sensitive-breach@hibp-integration-tests.com             | Returns no breaches and no pastes. A sensitive breach exists against this account in the underlying data structure.                    |
| unverified-breach@hibp-integration-tests.com            | Returns one unverified breach and no pastes.                                                                                           |

### Plugins

I did some tests using the following plugins:

#### Lighthouse

![Lighthouse](readme-images/lighthouse-report.png)

#### Axe Accessibility

![Axe](readme-images/axe-report.png)

#### Next.js Web Vitals

![Web Vitals](readme-images/web-vitals.png)
