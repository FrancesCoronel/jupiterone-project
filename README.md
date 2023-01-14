# JupiterOne Coding Exercise

Coding Exercise for JupiterOne 🪐️

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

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
  - We want to see you implement your own solution for the sortable/searchable table, please don't reach for a 3rd part library to implement this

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

```bash
❯ node --version
v19.4.0
```

### Development Server

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Making Updates

You can start editing the page by modifying `pages/index.tsx`. The page auto-updates as you edit the file.

## API Routes

[API routes](https://nextjs.org/docs/api-routes/introduction) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.ts`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

## Fonts

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Notes

- I got the JupiterOne logo from the [Press Kit](https://www.jupiterone.com/press-kit)
- I got the favicon directly from JupiterOne's website
