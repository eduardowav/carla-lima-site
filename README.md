# Carla Lima · Portfolio

A mobile-first, link-in-bio landing page for Carla Lima, an event storymaker in Belém, Brazil. It turns Instagram visitors into WhatsApp booking requests.

**Live:** [bycarlalima.pages.dev](https://bycarlalima.pages.dev)

## Screenshot

![Home page](docs/screenshot-home.png)

## Stack

- **Vite + React 19 + TypeScript**
- **Tailwind CSS 4**, with the brand colors and fonts defined as theme tokens
- **Fontsource**, with fonts self-hosted instead of loaded from Google Fonts
- **Cloudflare Pages** for hosting, with every push to `main` deployed automatically

There is no backend. Every call to action is a `wa.me` link with a pre-filled message.

## Run locally

Requires Node 20+.

```bash
npm install
npm run dev       # http://localhost:5180
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build
```

## Decisions

**Static site, not Wix or WordPress.** The page has one job: show the work and get the visitor to message Carla on WhatsApp. It needs no database, login or admin panel, so a builder or CMS would add a monthly fee, plugin updates and a security surface without giving the business anything in return. As a static build on a CDN, it costs nothing to host, opens fast on the phones Instagram traffic comes from, and has nothing on the server to patch. The trade-off is that Carla can't edit it in a visual editor. The next decision covers that.

**All content lives in one typed file.** Contact details, packages, prices, videos and testimonials are data in `src/content.ts`. The components only render that data. A price change is a one-line edit that TypeScript checks at build time, with no component code to touch. Sections adapt to the data: the testimonials section stays hidden until the first real testimonial is added, and video cards show "coming soon" until a file is added.

**Built for slow mobile connections.** Videos use `preload="none"` and only download when someone presses play. Content images are WebP. Scroll animations use a single `IntersectionObserver` and are turned off for users who prefer reduced motion.

## Project structure

```
src/
  content.ts      # all site content (single source of truth)
  lib/            # WhatsApp links, scroll animations
  components/     # one component per page section
  assets/         # logo, photo, paper texture (WebP)
public/           # favicon, Open Graph image, videos
```

A content-editing guide in Portuguese, written for the client, is in [MANUTENCAO.md](MANUTENCAO.md).
