# Twistyy.craft

A storefront for handmade pipe-cleaner flowers, bouquets and keychains built
with Next.js, TypeScript, Tailwind CSS and Framer Motion.

## Local development

Use Node.js 22 and npm. From the project root, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) or the address printed by Next.js.
Run `npm run check` for TypeScript checks. Use `npm run build` followed by
`npm start` to preview the production build.

## Storefront settings

Edit products and enquiry options in `app/page.tsx`. The labelled canvas
illustrations in `app/Art.tsx` stand in for product photography. Favourites
are stored in the visitor's browser. Payments and a database are outside the current scope.

Optional settings in an untracked `.env.local` file enable the contact links.

| Variable | Public value |
| --- | --- |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Full Instagram profile URL |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Business number with country code, digits only |

Restart the development server after changes. Without these values, Instagram
shows a placeholder and visitors can copy enquiry drafts. Both settings are
visible in the browser. Never put secrets in public variables or commit credentials.

## Production deployment on Vercel

Import `diya2809/twistyy-website` into Vercel and use `main` as the production
branch. Select the Next.js preset with the repository root as the project
directory. Keep the default output directory and use Node.js 22 to match
the verified local build. The storefront builds without contact settings.

Before a release, run `npm ci`, `npm run build` and `npm start`. Check the
production page at 320, 390, 768, 1024 and 1440 CSS pixels. Confirm that
the page fits the viewport, open Shop, filter by Keychains, then open and
close the Daisy Charm enquiry. Repeat on the Vercel preview before launch.

The catalogue still uses placeholder illustrations. Confirm product details
and test the public contact links before announcing the store.
