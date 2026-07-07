# Vercel Next.js Sample

A tiny Next.js app for learning and testing Vercel deployments.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Test the API route

Open `http://localhost:3000/api/health`.

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in Vercel.
3. Keep the defaults:
   - Framework Preset: `Next.js`
   - Build Command: `npm run build`
   - Output Directory: `.next`
4. Click Deploy.

Optional: add an environment variable in Vercel named `NEXT_PUBLIC_APP_ENV` with a value like `preview` or `production`.
