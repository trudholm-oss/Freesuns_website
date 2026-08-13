# Freesuns website concept

An interactive redesign concept for Freesuns solar roofs.

## Local development

Requires Node.js 22 or newer.

```bash
corepack enable
pnpm install
pnpm run dev
```

## Production build

```bash
pnpm run build
pnpm run preview
```

## Render deployment

The included `render.yaml` configures a public Render Static Site. In Render,
create a new Blueprint and select this repository. Render will build the site
and provide a public `onrender.com` URL. Every push to the connected branch
will deploy automatically.

## Handoff notes

- Main page: `app/FreesunsPrototype.tsx`
- Styling: `app/globals.css`
- Images: `public/images/freesuns/`
- Render configuration: `render.yaml`

The investment figures and the landing-page hero are illustrative concept
content and should be reviewed before use as a production corporate website.
