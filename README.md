# hassanraza04.github.io/portfolio

My personal site: the projects I've built, my research, where I've worked, and a few things about me.

**Live:** https://hassanraza04.github.io/portfolio/

It's a static [Astro](https://astro.build) site with no framework on the client. Every interactive piece is a small script attached to one component, and most of the visuals are computed at build time:

- **The hero** cleans up five messy venue records in five steps. The two places and their final facts come from [Niklo](https://github.com/hassanraza04/niklo)'s public catalog.
- **Niklo's map** plots all 464 venues from that catalog by their real coordinates.
- **The Qlub Field outbox** lets you take the signal away, log a few changes, and watch them retry and sync without duplicates.
- **The research grid** steps through how ENCL gives each task its own frozen slice of a network.
- **The travel map** is a dot grid tested against Natural Earth country shapes with `d3-geo`, so there are no map tiles and no map library in the browser.
- **The contour lines** are generated from seeded noise with `d3-contour`.

## Run it locally

Requires Node 22.23 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:4321/portfolio/.

`npm run build` writes the static site to `dist/`, and `npm run preview` serves that build.

## Where things live

| Path | What |
| --- | --- |
| `src/content/work/*.md` | One file per project: front matter for the card and the page, Markdown for the write-up |
| `src/data/experience.ts` | Jobs, campus roles and education, which drive the timeline |
| `src/data/places.ts` | Countries visited and cities lived in |
| `src/data/profile.ts` | Name, links, email, and the CV file |
| `src/components/` | Page sections; project visuals are in `components/work/` |
| `src/styles/global.css` | Colours, type scale and shared styles, with a dark theme |
| `src/assets/` | Photos and screenshots, optimised at build time |

### Adding a project

Add a Markdown file to `src/content/work/`. The schema in `src/content.config.ts` lists every field. `visual` picks which custom visual the project uses, and `order` sets its position.

### Adding the CV

Put the PDF in `public/` and set `cv` in `src/data/profile.ts` to its file name. CV links then appear in the header, the contact section and the footer.

## Deploying

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`.

## Credits

Type is set in [Newsreader](https://fonts.google.com/specimen/Newsreader), [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk) and [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), self-hosted through Fontsource. Country shapes are from [Natural Earth](https://www.naturalearthdata.com) through `world-atlas`.
