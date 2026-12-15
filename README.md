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

The public WhatsApp Business destination and link builder live in `app/shop.ts`. Review the prefilled chat before sending. Prices are estimates and bouquets require a quote. Set `NEXT_PUBLIC_INSTAGRAM_URL` in an untracked `.env.local` for Instagram. Never put secrets in public settings.

## Production deployment on Vercel

Import `diya2809/twistyy-website` into Vercel and use `main` as the production
branch. Select the Next.js preset with the repository root as the project
directory. Keep the default output directory and use Node.js 22 to match
the verified local build. The storefront builds without contact settings.

Before a release, run `npm ci`, `npm run build` and `npm start`. Check the
production page at 320, 390, 768, 1024 and 1440 CSS pixels. Confirm that
the page fits the viewport, open Shop, filter by Keychains, then inspect the Daisy Charm checkout link without sending an order. Repeat on the Vercel preview before launch.

The catalogue still uses placeholder illustrations. Confirm product details
and test the public contact links before announcing the store.
