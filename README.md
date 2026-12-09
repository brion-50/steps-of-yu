# Steps of Yu 禹步

The project page for *Steps of Yu*, a ritual performance-installation by Fili 周 Gibbons. It runs as a Cloudflare Worker: anyone can open the page, and only you (with the password) can save changes to it.

## What's here

- `public/index.html`: the page (the Flood version), with `yubu.js` and `yubu.css`
- `public/img/`: the photos as WebP in three sizes, the pictogram animation and the water texture
- `public/handscroll.html`, `squares.html`, `compass.html`, `almanac.html`, `flood.html`: the earlier sketches, linked from the settings panel
- `src/worker.js`: serves the page, the login, and saving. Saved text, settings and uploads live in Cloudflare KV, not in this repository, so new versions pushed here keep them.
- `wrangler.jsonc`: the Worker settings. The KV store (`YU`) is made on the first deploy.

## Settings on Cloudflare (once)

1. In the Worker, go to **Settings → Variables and Secrets → Add**.
   - Type: **Secret**. Name: `PASSWORD`. Value: a long password only you know.
2. Deploy again (or push to `main`).

Then open `/login`, enter the password, and that device stays logged in for 180 days. Changing the password logs every device out. After 10 wrong tries from one address, that address has to wait an hour.

## Editing the page

- **Cmd/Ctrl + Shift + E**: edit any text on the page.
- **Cmd/Ctrl + Shift + M** (or hold the small square in the corner): settings. Video link, first screen, each slide's photo, ripple and brightness, show or hide slides, upload animation frames or a GIF, upload a font for the large characters, display.

When you are logged in, changes save to the site for everyone. When you are not, they stay in your browser only. The first save each day keeps a copy of the day before, for a year.

## Changing the code

Each push to `main` deploys by itself. Your saved edits stay in KV, so a new version opens with them.

## AI crawlers

`robots.txt` asks AI training crawlers to stay away, and the pages carry `noai` tags. For a firmer block, turn on **Security → Bots → Block AI bots** for the domain in Cloudflare.
