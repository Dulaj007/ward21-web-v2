# WARD 21

The website of [WARD 21](https://github.com/Dulaj007/WARD21-UNITY), a free first person horror game from Sri Lanka. The page is dark, and the visitor holds the flashlight.

![Moving the flashlight over the start page, then the game in the hallway](docs/ward21.webp)

## What is on it

- **A flashlight.** All dark scenes share one light, which follows the mouse or a finger. Without a pointer it moves slowly by itself.
- **A small game in the hallway.** Find three keys, but he comes closer whenever your light is somewhere else. Works with a mouse, a finger or the arrow keys.
- **A phone that rings.** Answer it, and Emily asks the questions of the story.
- **A wall with photos from the game**, with a large view and arrow keys.
- **The trailer** in an old television. YouTube is only contacted after you press play.
- **"Check this computer"** compares the graphics card and the memory with the requirements, inside the browser.
- **Comments, bug reports and DMCA notices**, kept in a Firebase database.
- **English and Sinhala**, each with its own addresses: `/news` and `/si/news`.
- **An age check** with the exact date of birth, asked only once.
- **Sounds** made by the browser, without any sound files. They are off until you switch them on.

| | |
|---|---|
| ![The phone on the wall and the story on old paper](docs/story.jpg) | ![Photos from the game on a dirty wall](docs/inside.jpg) |
| ![The trailer in an old television](docs/trailer.jpg) | ![The requirements on green hospital tiles](docs/requirements.jpg) |

![Four pages on a phone: start page, game, Sinhala start page, updates](docs/phone.jpg)

## Start it

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site on your computer |
| `npm run build` | Builds the site into `dist` and writes the HTML of every page |
| `npm run preview` | Shows the finished build |
| `npm run lint` | Checks the code |
| `npm test` | Runs the tests |

## Settings

Copy `.env.example` to `.env`. All settings are optional: without them the site works, and players are sent to Discord instead.

| Setting | What it is for |
|---|---|
| `VITE_FIREBASE_DATABASE_URL` | The Firebase Realtime Database for comments, reports and downloads |
| `VITE_DOWNLOAD_LINK` | Where the download button leads to |
| `SITE_URL` | The address of the site, for the sitemap and link previews. Vercel fills it in by itself |

Paste [database.rules.json](database.rules.json) into the rules of the database (Firebase console, Realtime Database, Rules). With these rules everyone can read the comments, but nobody can read names and emails of players, or change and delete anything.

## How it is built

React 19, Vite 8 and Tailwind CSS 4. There is no server: the build writes the finished HTML of every page, so the text is there before any script runs, and search engines and link previews can read it.

```text
scripts/prerender.js   Writes the HTML of every page after the build
src/
  data/                All texts in English and Sinhala, requirements, credits
  lib/                 Flashlight, hallway game, sounds, database, age check
  components/          Header, footer, age check, download window, form fields
  sections/            The parts of the start page, from top to bottom
  pages/               Start page, updates, credits, reports, legal pages
  media/               Pictures, videos, photos from the game
tests/                 Rules of the game, age check, texts
```

**Add an update:** put a new entry at the top of `news.entries` in `src/data/en.js` and `src/data/si.js`, and its photo into `src/data/news.js`. The tests tell you if a text is missing in one language.

**Add a photo:** save it as `src/media/photos/name.webp` (1440 pixels wide) and `name-s.webp` (640 pixels wide), then add the name to the list in `src/sections/Inside.jsx`.

Every pull request is linted, tested and built by [GitHub Actions](.github/workflows/ci.yml).

## Made by

[Yasitha Dulaj](https://github.com/Dulaj007), who also made the game. Pictures, videos and texts belong to WARD 21.
