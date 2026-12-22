# Pradeep Kumar, portfolio

The personal site of Pradeep Kumar, Senior Backend Engineer (Ruby on Rails,
Elixir). It covers work experience, skills, certifications, earlier projects and
a contact form. It is a static React app with no backend of its own, deployed on
Vercel.

<!-- TODO(Pradeep): add the live URL. -->

**Live site:** _TODO_

<!-- TODO(Pradeep): save a screenshot as docs/screenshot.png, then replace the
     line below with: ![Home page](docs/screenshot.png) -->

_Screenshot: TODO_

## Stack

| Area | Tools |
| --- | --- |
| App | React 18, React Router 7, Vite 8, react-markdown |
| Styling | Tailwind CSS 3, Poppins (self-hosted with Fontsource) |
| 3D and motion | Three.js with React Three Fiber and drei, Framer Motion, react-tilt |
| Timeline | react-vertical-timeline-component |
| Contact form | EmailJS |
| Hosting | Vercel |

## Run it locally

You need Node 22.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site |
| `npm run lint` | Runs ESLint |
| `npm run check:budget` | Checks file sizes in `dist/` (build first) |
| `npm run test:e2e` | Tests the iPhone layout in WebKit |
| `npm run lighthouse` | Runs Lighthouse CI on `dist/` (build first, needs Chrome) |

The first time, download the test browser with `npx playwright install webkit`.

## Where to edit content

| Content | File |
| --- | --- |
| Hero links, email, availability line | `src/constants/index.js` (`profile`) |
| Service cards, skills, experience, certifications, earlier projects | `src/constants/index.js` |
| Case studies | `src/content/case-studies/<slug>.js` |
| Write-ups | `src/content/<slug>.md` |
| Hero headline | `src/components/Hero.jsx` |
| About text | `src/components/About.jsx` |
| Page title, description, link preview tags, search data | `index.html` |
| Search engine files | `public/robots.txt`, `public/sitemap.xml` |

Add a line to `public/sitemap.xml` for each case study or post you publish.

## Quality checks

GitHub Actions (`.github/workflows/ci.yml`) runs on every push:

- lint, build, file size budgets and `npm audit --audit-level=high`;
- Playwright in WebKit at 440x956 and 956x440: no sideways scrolling, every
  navigation link reaches its section, and the contact form shows errors when
  submitted empty;
- Lighthouse on a phone profile, with minimum scores (performance 85, others 95)
  and download size budgets.

File size limits are in `scripts/check-budget.js`; Lighthouse limits are in
`lighthouserc.json`. If you add a large file on purpose, raise the limit there.

## Images and 3D

Use WebP for images, with `width`, `height` and `loading="lazy"` on anything
below the first screen. The 3D code loads only when a canvas is shown. If a scene
cannot run (no WebGL, a failed download, or the phone takes the 3D context
away), a static image appears instead.

## Case studies and write-ups

The file name becomes the address: `src/content/case-studies/<slug>.js` is
served at `/work/<slug>`, and `src/content/<slug>.md` at `/writing/<slug>`.

- To add one, copy an existing file and edit it.
- Diagrams and images go in `public/` and are referenced from the root, for
  example `/diagrams/<slug>.svg`. Images from other sites are blocked.
- Post dates use `YYYY-MM-DD`; the newest post is listed first.
- `draft: true` hides a page on the built site. `npm run dev` shows drafts, and
  so does a build with `VITE_SHOW_DRAFTS=true`. Draft text still ships inside the
  JavaScript, so never put private notes in a draft.
- The Writing link appears in the navigation once a post is visible.

## Home page scroll animation

On a computer, the first screen is pinned while the camera flies into the 3D
monitor (`Journey.jsx` and `canvas/ScrollCamera.jsx`). The results shown there are
in `src/constants/results.js`. Phones and Lite mode get a zoom on the static image
instead. People who turn motion off get a still page with the same content.

Job cards show `summary` first and `points` under "Show details"; both are in
`src/constants/index.js`.

## Ask about me

The chat in `src/components/ask/` is a design for now: its answers are written by
hand in `questions.js`, and a typed question gets a "design preview" reply. Do not
put it on the live site until the real assistant is connected.

## Lite mode

The switch in the navigation swaps the 3D computer for a static hero image and
the star field for a CSS background. The 3D Earth stays, and loads only when the
contact section scrolls into view. Lite mode is on by default on touch devices
and screens narrower than 768 px, and the visitor's choice is remembered.

## Contact form

Messages are sent from the browser through EmailJS. The identifiers in
`src/components/Contact.jsx` are visible to anyone, so the recipient address
belongs in the EmailJS template, not in the code.

## Deployment

`vercel.json` sets the security headers, including a Content Security Policy.
Add any new third-party host (scripts, fonts, images or API calls) to that
policy, or the browser will block it. It also rewrites every path to
`index.html`, so page addresses work when opened or refreshed.

## Credits

Both 3D models are licensed under
[CC BY 4.0](http://creativecommons.org/licenses/by/4.0/) and have been
compressed for this site. The static computer and planet images are renders of
these models.

- ["Gaming Desktop PC"](https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66)
  by [Yolala1232](https://sketchfab.com/Yolala1232)
- ["Stylized planet"](https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70)
  by [cmzw](https://sketchfab.com/cmzw)
