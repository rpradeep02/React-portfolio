# Pradeep Kumar, portfolio

The personal site of Pradeep Kumar, Senior Software Engineer (Ruby on Rails,
Elixir, React). It covers work experience, skills, certifications, earlier projects and
a contact form. It is a React app deployed on Vercel, with one small server
function for the AI chat.

**Live site:** <https://pradeep-3d-portfolio.vercel.app/>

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
| `npm test` | Tests the AI chat's server code with a fake AI |
| `npm run check:budget` | Checks file sizes in `dist/` (build first) |
| `npm run test:e2e` | Tests the site in Safari's engine (iPhone) and Chrome |
| `npm run lighthouse` | Runs Lighthouse CI on `dist/` (build first, needs Chrome) |

The first time, download the test browser with `npx playwright install webkit`.
The click tests use the Google Chrome installed on your computer.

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

## Ask about me (the AI chat)

A small astronaut in the corner opens it (`src/components/ask/Greeter.jsx`). On the home
page it greets each visitor once per visit, and it moves its speech bubble so that it never
covers a link.

Visitors can pick a ready question or type their own.

- **Ready questions** use Pradeep's own answers in `src/components/ask/questions.js`.
  They never use the AI.
- **Typed questions** go to `/api/ask` (`api/ask.js` and `server/ask.js`), which asks
  Groq's `openai/gpt-oss-120b`, or the smaller `openai/gpt-oss-20b` when the first is
  busy: each has its own free limit. About Pradeep, the AI only knows what is in
  `server/facts.js`. It also answers quick everyday questions from its own knowledge.
- **Date, time and weather** come from the server (`server/lookup.js`), because an AI model
  cannot know them. It also counts letters, which AI models often get wrong. The weather is from Open-Meteo: free, no key, for sites without ads or
  subscriptions. It needs the credit link that the chat shows. A weather question, or the
  time in another city, uses two of the day's AI questions.

When the resume or a job changes, update `server/facts.js` too.

What keeps it safe:

- The key stays on the server. The browser never sees it.
- The server drops any answer about Pradeep with a number, address or link that is not in
  the facts. From everyday answers it removes any claim about Pradeep.
- About every other everyday answer ends with a playful line about interviewing Pradeep.
  The server decides when and checks it for claims (`server/pitch.js`).
- After 4 off-topic questions in a row, the answer also explains the free limit and points
  back to the resume.
- Essays, code, role play and medical, legal or money advice are politely refused.
- For the weather, Open-Meteo only gets a place name, or the visitor's area to about 10 km.
- Asked about one tool, such as Kafka, it also removes other work that the facts do not
  connect to that tool (`server/onTopic.js`).
- Greetings and polite refusals are the AI's own words, but short, and they pass the same
  check. If one fails, visitors see fixed text instead.
- Each visitor gets 20 questions in 10 minutes and 40 a day. Groq's free plan allows about
  100 a day on each of the two models, for everyone together.
- The free plan also has a limit per minute for everyone together. When it is reached, the
  server waits up to 18 seconds and tries again before it says the AI is busy.
- Questions are never logged here. Groq may keep them for up to 30 days, unless Zero
  Data Retention is on.

### Check the real AI's answers

`npm test` uses a fake AI. To ask the real one a set of recruiter and trick questions, run
this after changing the facts or the rules, with the address of a Vercel test copy:

```
npm run test:ai -- https://the-test-copy.vercel.app
npm run test:ai -- https://the-test-copy.vercel.app "kafka|salary"
npm run test:ai -- https://the-test-copy.vercel.app "" spare
```

The last one checks the smaller model. The second one asks only the questions with those words. Prefer it for a small change: the
live site shares the same daily limit, so a full run can leave visitors without the AI.

It takes about 25 minutes and uses about 45 of the day's 100 questions. One visitor can ask 40 a
day, so use a fresh test copy each time. Read the answers
too: a rule can pass while the wording is still wrong.

### Turn the AI on

Until this is done, typed questions say the AI isn't available.

1. Create a key at https://console.groq.com/keys. Stay on the free plan.
2. Turn on Zero Data Retention at https://console.groq.com/settings/data-controls.
3. In Vercel, open the project's settings and add an environment variable named
   `GROQ_API_KEY`, marked as secret or sensitive.
4. Redeploy. A new key only works in new deployments.
5. Recommended: add a rate limit rule in the Vercel firewall for the path `/api/ask`,
   30 requests per 10 minutes for each IP address. The limits in the code are kept in
   memory, so they are only a first line.

To try it on your computer, put `GROQ_API_KEY=...` in a file named `.env.local` and run
`npm run dev`. Git ignores that file. Never start the name with `VITE_`: that would put
the key in the website.

## Lite mode

The switch in the navigation swaps the 3D computer for a static hero image and
the star field for a CSS background. The 3D Earth stays, and loads only when the
contact section is near. A picture of it shows until the 3D one is really drawn. Lite mode is on by default on touch devices
and screens narrower than 768 px, and the visitor's choice is remembered.

## Contact form

Messages are sent from the browser through EmailJS. The identifiers in
`src/components/Contact.jsx` are visible to anyone. In the EmailJS template, set
"To Email" to a fixed address and "Reply To" to `{{reply_to}}`. A fixed address stops
strangers from using the form's identifiers to send email to other people.

If messages stop arriving, look at the email history in the EmailJS dashboard, and at
the browser console: the form logs the reason EmailJS gives.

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
