# One Year Ani

A standalone anniversary website.

## Run locally

Requirements: Node.js 20+ and npm.

```sh
npm install
npm run dev
```

## Deploy to Vercel

This project uses TanStack Start with Nitro for Vercel deployment.

1. Import the repository into Vercel.
2. Set the Framework Preset to **TanStack Start** (the included `vercel.json` also declares it).
3. Keep the Root Directory set to the folder containing this `package.json`.
4. Leave the Build Command and Output Directory at their detected defaults.
5. Deploy.

The Vite config includes the Nitro plugin required for TanStack Start server routes on Vercel.
