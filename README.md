# Christovel Slat Portfolio

A Next.js portfolio with static project case studies and contact via email.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run lint`, `npm run typecheck`, and `npm run build` to check changes. Run `npm test` after building to verify contact links, case-study routes, and thumbnail files. Use `npm start` to serve the production build locally.

## Deployment

Deploy as a Next.js application. Set the build-time `SITE_URL` environment variable to override the production origin used for canonical URLs and social previews. On Vercel, the site uses the established CV address, christovel-dev-web.vercel.app, by default. Contact links open the visitor's email app and require no backend credentials.

Project content lives in `lib/projects.ts`. Add responsive WebP thumbnails and gallery images in `public/images`.
