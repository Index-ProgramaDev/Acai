# Bendita Polpa

Independent TanStack Start application, configured for deployment to Vercel with Nitro.

## Local development

Requires Node.js 24 or newer.

```sh
npm install
npm run dev
```

## Deploy to Vercel

Import this folder as its own Vercel project, with this directory as the project root. Vercel detects TanStack Start and Nitro from `vercel.json` and `vite.config.ts`.

```sh
npx vercel
```

Use `npx vercel --prod` when ready to publish to production.
