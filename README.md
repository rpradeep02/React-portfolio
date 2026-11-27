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
| App | React 18, React Router 7, Vite 8 |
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
| `npm run lint` | Runs ESLint (it still reports known problems) |

## Where to edit content

| Content | File |
| --- | --- |
| Hero links, email, availability line | `src/constants/index.js` (`profile`) |
| Service cards, skills, experience, certifications, projects | `src/constants/index.js` |
| Hero headline | `src/components/Hero.jsx` |
| About text | `src/components/About.jsx` |
| Page title, description, link preview tags | `index.html` |

## Phones and small screens

Touch devices and screens narrower than 768 px get a lighter version: a static
hero image instead of the 3D computer, a CSS star background, and a 3D Earth
that loads only when the contact section scrolls into view.

## Contact form

Messages are sent from the browser through EmailJS. The identifiers in
`src/components/Contact.jsx` are visible to anyone, so the recipient address
belongs in the EmailJS template, not in the code.

## Deployment

`vercel.json` sets the security headers, including a Content Security Policy.
Add any new third-party host (scripts, fonts, images or API calls) to that
policy, or the browser will block it.

## Credits

Both 3D models are licensed under
[CC BY 4.0](http://creativecommons.org/licenses/by/4.0/) and have been
compressed for this site. The static hero image is a render of the desktop
model.

- ["Gaming Desktop PC"](https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66)
  by [Yolala1232](https://sketchfab.com/Yolala1232)
- ["Stylized planet"](https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70)
  by [cmzw](https://sketchfab.com/cmzw)
