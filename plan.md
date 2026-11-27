# Portfolio Improvement Plan — Pradeep Kumar

Nov 26, 2026 · @Luffy

## Summary

Fix mobile and security first (about 1 week), then reposition the site from "React tutorial projects" to "senior backend engineer who ships integrations at scale". That second change will do far more for hiring than any visual feature.

I read every file in `react-portfolio` and ran `npm audit`. I did not test on a real iPhone, so the mobile causes below come from the code, not from a device.

The three biggest problems:

1. **Mobile crash and scroll lock.** The page creates 15 separate 3D canvases and downloads about 18 MB of 3D models and textures. iOS Safari has a hard limit on 3D canvases and memory, so on an iPhone canvases go blank or the tab reloads. The 3D scenes also grab finger drags, so scrolling gets stuck. The "Pinch now to reveal..." text in `mobile.jsx` is a workaround for this.
2. **The site undersells you.** You have 6 years of Rails plus Elixir, Kafka and Salesforce/HubSpot OAuth work at SalesLoft. The site leads with "I develop Ruby on rails and React based web applications" and shows beginner projects (game hub, expense app, two Django apps). A hiring manager for a senior backend role sees a junior frontend portfolio.
3. **Security hygiene.** Anyone can use your EmailJS keys from the page source, and the recipient email is sent from the browser. `npm audit` reports 34 known vulnerabilities (1 critical, 23 high). There are no security headers.

The site is also built on a widely copied YouTube 3D template. Many recruiters have seen this exact layout, which makes the design itself work against you. Your content needs to carry the page.

## Phase 1: Fix mobile (iPhone 17 Pro Max)

The best fix is a **lite mode for touch screens**: show a static hero image, a plain icon grid for skills, and load the Earth only when it scrolls into view. That removes about 13 of the 15 3D canvases on phones and fixes most rows below at once.

The iPhone 17 Pro Max screen is 440 px wide and 956 px tall in the browser (956 × 440 in landscape). Your Tailwind `xs` breakpoint is 450 px, so the phone gets the smallest layout in portrait. In landscape it gets the desktop layout.

What a visitor sees today: they open your link from LinkedIn. The hero computer takes a few seconds to download, then they try to scroll and their finger rotates the computer instead. They reach Skills, 12 more 3D balls start, and Safari either blanks some of them or reloads the page.

| # | Problem | File | Fix |
| --- | --- | --- | --- |
| 1 | 15 3D canvases on one page (12 skill balls + computer + Earth + stars). iOS Safari limits these and runs out of graphics memory | `Tech.jsx`, `canvas/*.jsx` | On touch or under 768 px, render skills as `<img>` icons. Show a static image instead of the computer. Mount Earth only when visible |
| 2 | About 18 MB of 3D files: computer textures 9.4 MB, computer model 5.9 MB, planet 3 MB, hero background PNG 912 KB | `public/desktop_pc`, `public/planet`, `herobg.png` | Compress with `gltf-transform` (Draco or Meshopt, WebP textures at 1024 px). Target under 2 MB total. Convert `herobg.png` to WebP |
| 3 | Finger drags rotate the 3D scenes instead of scrolling the page | `Computers.jsx`, `Ball.jsx`, `Earth.jsx` | Turn off `OrbitControls` on touch devices and set `touch-action: pan-y` on canvases. Then delete `mobile.jsx` and the "Pinch now" text |
| 4 | `h-screen` (100vh) is taller than the visible area when Safari's toolbar shows, so the scroll hint at the bottom is hidden | `Hero.jsx` | Use `min-h-[100svh]` |
| 5 | Hero text and the 3D computer are both absolutely positioned and overlap on narrow screens | `Hero.jsx` | On mobile, stack the text, then the image, in normal flow |
| 6 | Landscape (956 × 440) switches to the desktop layout: 60 px heading and full nav in 440 px of height. No safe-area padding for the Dynamic Island side | `index.html`, `Navbar.jsx`, `styles.js` | Add `viewport-fit=cover` and `env(safe-area-inset-*)` padding. Add a `max-height: 500px` rule to shrink the hero |
| 7 | "Work" in the nav does nothing: the link points to `#work` but the Works section has an empty id | `Works.jsx`, `Tech.jsx`, `Experience.jsx` | `SectionWrapper(Works, "work")`, `SectionWrapper(Tech, "skills")`. Wrap Experience too and add both to the nav |
| 8 | The menu button is an image with a click handler. It does not close on outside tap or Escape, and screen readers cannot use it | `Navbar.jsx` | Make it a `<button>` with `aria-label` and `aria-expanded`. Close on outside tap, link tap and Escape |
| 9 | A `<p>` is placed inside another `<p>`. The browser splits it and the layout shifts | `Works.jsx` | Change the outer `motion.p` to `motion.div` |
| 10 | The GitHub button on project cards is a 40 px `div`, and its hover class `card-img_hover` is not defined anywhere | `Works.jsx` | Use an `<a>` at least 44 px, always visible, with `rel="noopener noreferrer"` |
| 11 | Tilt effect fires while scrolling with a finger and causes jank | `About.jsx`, `Works.jsx` | Skip `Tilt` on touch devices |
| 12 | Sections fade in only when 25% is on screen. A section taller than 4 screens never reaches that and stays invisible | `SectionWrapper.jsx` | Use `amount: 0.1` and respect `prefers-reduced-motion` |
| 13 | Every canvas uses `preserveDrawingBuffer` (extra memory), and the stars redraw every frame (battery and heat) | `canvas/*.jsx` | Remove `preserveDrawingBuffer`. Cap `dpr` at 1.5 on phones. Use fewer stars, or a CSS background on mobile |

**How to check it:** Chrome DevTools device mode at 440 × 956 and 956 × 440, then your real iPhone with Safari Web Inspector (Mac) or remote debugging. Phase 4 adds an automatic iPhone test so this does not break again.

## Phase 1: Fix security problems

The contact form is the only real risk to you. The rest is hygiene, but a hiring manager who opens your repo or runs a header scan will notice it.

Why the form matters, as a scenario: someone opens DevTools on your site and copies the EmailJS service id, template id and public key from `Contact.jsx`. The recipient (`to_email`) is also sent from the browser. If your EmailJS template uses `{{to_email}}` as the "To" address, they can send any email to anyone through your account. Your monthly quota runs out, your real contact form stops working, and EmailJS can suspend the account.

| Risk | Severity | File | Fix |
| --- | --- | --- | --- |
| EmailJS keys and the recipient address are in the browser code, and also left in comments | High | `Contact.jsx` | In the EmailJS dashboard, set a fixed "To" address (not `{{to_email}}`), turn on the allowed-domain list, rate limit and reCAPTCHA. Rotate the public key (the old one is in git history). Delete the comment lines. If you'd rather drop EmailJS, Formspree or Web3Forms work the same way with no server, or use a plain email button |
| Form has no validation: empty or huge messages go through | Medium | `Contact.jsx` | Add `required`, `maxLength` and a hidden honeypot field. Show success or error inline instead of `alert()`. Remove `console.log(error)` |
| 34 known vulnerabilities in packages (1 critical, 23 high, 9 moderate, 1 low). Most are in build tools (Babel, Vite 4, esbuild, Rollup); some ship to the browser (react-router, lodash via drei) | Medium | `package.json` | Run `npm audit fix`. Upgrade Vite to the current major, and `react-router-dom` and `@react-three/drei` to their latest versions (Phase 3 uses the router for case-study pages). Re-run `npm audit` until no high or critical remain |
| Project links use `window.open(url, "_blank")`. The opened page can change your tab's address (reverse tabnabbing) | Low | `Works.jsx` | Use `<a target="_blank" rel="noopener noreferrer">` |
| No security headers: no Content-Security-Policy, nothing to stop your site being framed (clickjacking) | Low | new `vercel.json` | Add `Content-Security-Policy` (allow self, `api.emailjs.com` and your font host), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `frame-ancestors 'none'`. Check at securityheaders.com |
| Google Fonts loaded with CSS `@import`, all 9 weights of Poppins | Low | `index.css` | Self-host with `@fontsource/poppins`, 3 weights only. Faster first paint, and the CSP gets simpler |

Good news: `dist`, `.idea` and `.vercel` are not committed to git, so no build output or editor files leak from the repo.

## Phase 2: Content fixes that change how recruiters see you

This phase is mostly text edits in `constants/index.js`, `Hero.jsx`, `About.jsx` and `index.html`. It costs the least and helps your hiring chances the most.

Think of it as a sales page. A hiring manager for a senior Rails role opens your link between two meetings. In the first screen they need to see: who you are, what level you are, what kind of systems you build, and how to reach you. Today they see "Hi, I'm Pradeep / I develop Ruby on rails and React based web applications" and a 3D computer.

### Hero and About

- **Headline:** something like "Senior Backend Engineer, Ruby on Rails and Elixir. I build CRM integrations and event-driven sync at SalesLoft." Add the role you want and your location preference (Chennai, remote, relocation) under it.
- **Buttons in the hero:** Download resume (PDF), GitHub, LinkedIn, Email. There is no resume link or LinkedIn anywhere today, and your email only shows inside an error alert.
- **Nav title:** change "Rails Developer" to "Senior Backend Engineer" to match your current title.
- **About:** drop "create exceptional User Experience", which is a frontend line. Tell the SalesLoft story in 3 sentences: you keep CRM data in sync between SalesLoft and Salesforce, HubSpot and Dynamics, using Kafka-driven sync in Elixir and OAuth flows with Redis locking. End with what you care about (reliability, observability, clean data).
- **The 4 service cards** say Ruby on Rails, Ruby, React, Rspec, and use stock icons that do not match (a phone icon for Rails). Replace them with what you do: CRM integrations, event-driven systems (Kafka, Elixir), Rails APIs and data (MySQL, Postgres), auth and SSO (OAuth, token refresh).

### Skills

- Remove HTML 5, CSS 3 and Tailwind from the main list. For a senior backend role they push you toward junior.
- Add what your experience already shows: Elixir, Kafka, Redis, Salesforce/HubSpot/Dynamics APIs. Add Sidekiq, Docker or AWS only if you have used them for real.
- Fix typos: "Rpsec" to RSpec, "PostgresSQL" to PostgreSQL, "git" to Git.
- Group skills into rows (Languages, Frameworks, Data, Messaging, Integrations) instead of 12 floating balls. It reads faster and solves the mobile problem.

### Experience

- Fix company names: "plansource" to PlanSource, "CornerStone Ondemand" to Cornerstone OnDemand.
- **Check the dates against your resume.** The site shows PlanSource Software Engineer from Jun 2023 and Associate until Jun 2023. Your resume says Apr 2023 and Mar 2023. Recruiters compare these.
- Move the "Claude Certified Architect" line out of the SalesLoft bullets into its own Certifications row with the Credly badge link.
- Explain internal names in plain words. "Polar endpoint" and "Turnpike" mean nothing outside SalesLoft. Say what they do: "a public API that combines opportunities, accounts and leads" and "a Kafka consumer library".
- Add numbers you can defend in an interview: records synced per day, error rate before and after, number of customer orgs, time saved. Example: "Added Redis mutex locking to OAuth token refresh, cutting duplicate-refresh failures from \[X\]/day to \[Y\]." Use only figures you can explain.
- Lead each role with your 3 strongest bullets and cut weak ones like "Fixed bugs from the engineering backlog".

### Projects

- The five projects (game hub, expense app, Rails blog, 2 Django apps) are tutorial-level, and the Django ones confuse a Rails story. Move them to a small "Earlier work" row, or remove the Django ones.
- Put the case-study pages of your real work (Phase 3) above them as the main projects.
- Cut the paragraph "Following projects showcases my skills..." and "Click on the Github icon...". The cards should speak for themselves.

### Leftovers to delete

- Fake testimonials in `constants/index.js` ("Rick proved me wrong", random stock photos) and the empty `Feedbacks.jsx`. If someone finds them in the repo it looks careless. Replace them later with real LinkedIn recommendations, with permission.
- The Vite starter README. Your GitHub repo is part of the portfolio, so write a real README: what the site is, stack, how to run it, a screenshot.

### Link previews and search

- Page title: "Pradeep Kumar, Senior Backend Engineer (Ruby on Rails, Elixir)".
- Add a meta description and an Open Graph image (1200 × 630). Today a link shared on LinkedIn or WhatsApp shows no picture or summary.
- Use a custom domain if you can (for example your name .dev) instead of the Vercel subdomain.

## Phase 3: New features you can build in React

Every feature here runs in the browser and deploys on your current Vercel setup: no server, no paid API. The site can't show running Rails code anymore, so it has to show your backend thinking instead, through case studies and write-ups.

| Rank | Feature | Why it helps you get hired | Effort |
| --- | --- | --- | --- |
| 1 | **Case-study pages** for your real work (SalesLoft CRM sync, Cornerstone SSO) | Shows how you think about real systems: problem, design, trade-offs, results. This is how senior engineers are judged | 1 to 2 days each |
| 2 | **Write-ups section**: short posts kept as Markdown files in the repo | Shows senior judgment, and each one doubles as a LinkedIn post | 1 day each |
| 3 | **Skills by category, click to filter**: clicking a skill highlights the experience bullets that use it | Turns a wall of logos into evidence. Also replaces the 12 3D balls that crash phones | 1 day |
| 4 | **Resume page** at `/resume`, built from the same `constants/index.js`, with print styles so "Download PDF" is the browser's print dialog | One source for site and resume, so dates can't drift apart again | 1 day |
| 5 | **Certifications and proof row**: Credly badge, GitHub profile | Quick credibility a recruiter can check | Half a day |
| 6 | **Latest GitHub repos**, fetched from GitHub's public API in the browser (no key needed), cached for an hour | Shows you're active without you updating the site | Half a day |
| 7 | **Lite mode switch** in the nav: visitors turn 3D off, and the choice is remembered | Builds on the Phase 1 fix and gives control to people on slow phones | Half a day |
| 8 | **Open-to-work banner and "Copy email" button** with a small confirmation toast | Makes the next step obvious | 1 hour |
| 9 | **Vercel Web Analytics** (one package, no server; check the current free limit on the Hobby plan) | Shows whether recruiters visit and which sections they read | 1 hour |

### 1. Case-study pages, walked through

Take your Conversation Intelligence bullet. A sales rep finishes a recorded call in SalesLoft. AI makes a transcript and a summary, but the rep's manager works in Salesforce and can't see any of it. Your change synced the summary and timestamps into the Salesforce activity, so the manager sees what happened on the call without leaving Salesforce.

That story is the case study. One page per project, at a URL like `/work/conversation-sync`:

1. The problem in 2 sentences, from the user's side, like the one above
2. A diagram you draw yourself as an SVG or an image: data flow from SalesLoft to the CRM, with no internal service names
3. 3 decisions and their trade-offs (for example, why a Redis lock for token refresh, why Kafka for activity sync)
4. What went wrong and how you fixed it
5. Results, using only numbers you can explain in an interview

Keep it free of anything confidential to SalesLoft or Cornerstone: no code, internal URLs, customer names or private metrics.

These pages need React Router, so upgrade `react-router-dom` instead of removing it. Add a rewrite rule in `vercel.json` that sends every path to `index.html`. Without it, opening `/work/conversation-sync` directly or refreshing it shows a Vercel 404.

### 2. Write-ups section

Put posts in `src/content/*.md`. Render them with `react-markdown` at `/writing/:slug`, with a list page at `/writing`. Ideas from your own work:

- Stopping duplicate OAuth token refreshes with a Redis lock
- Upgrading Elixir 1.15 to 1.16 across two services: what broke and how it rolled out
- Syncing CRM activity through Kafka: ordering, retries and custom objects
- Building SSO and group-based access at Cornerstone

### 3. Skills filter, walked through

A hiring manager wonders "has he really used Kafka?" and taps the Kafka chip. The SalesLoft card opens, and the Turnpike bullet lights up with the others dimmed. Give each bullet a `skills: [...]` list in `constants/index.js` and filter on it. No new package needed.

### 4. Resume page

The date mismatch in Phase 2 happened because the site and your resume are kept separately. If `/resume` reads the same `experiences` list, they can never disagree. Add `@media print` styles: one column, no 3D, no nav, black text on white.

### Removed from the earlier plan

The Rails contact API, the CRM Sync Lab app, its multi-tenancy add-on, and the "Ask about me" assistant are gone, because each needs a server or a paid API. If you want a code sample later, a public Rails repo on GitHub (code only, not deployed) is enough to link from the site.

## Phase 4: Quality bar (speed, accessibility, search, tests)

Aim for a Lighthouse mobile score of 90+ in every category, and an automatic test that fails if the iPhone layout breaks again. Interviewers who care about quality sometimes run Lighthouse on candidate sites.

### Speed

- The JavaScript is one 1.18 MB file (last build in `dist`, July 2023), because three.js loads up front. Load the 3D parts with `React.lazy` so the text and buttons appear first.
- Phase 1 asset compression (18 MB down to under 2 MB) is the biggest speed win.
- Add `width`, `height` and `loading="lazy"` to images below the first screen. Use WebP.
- Wrap each 3D canvas in an error boundary. If the phone loses the 3D context, show a static image instead of a blank box.

### Accessibility

- Form inputs have `outline-none`, so keyboard users cannot see where they are. Add a `focus-visible` ring.
- Every project image has alt text "project\_image". Use the project name.
- Respect `prefers-reduced-motion`: no floating balls or slide-ins for people who turn motion off.
- One `h1` per page. "Overview." in About uses the hero heading style, which makes it look like a second page title.

### Search and sharing

- Meta description and Open Graph image (from Phase 2).
- `robots.txt`, `sitemap.xml`, and `Person` structured data with links to your LinkedIn and GitHub, so a search for your name shows the right profile.

### Tests and CI

- `npm run lint` fails today with 78 problems (68 errors, 10 warnings). Fix them, since the repo is part of your portfolio.
- GitHub Actions on every push: lint, build, `npm audit --audit-level=high`.
- A Playwright test using the WebKit engine (same as Safari) at 440 × 956 and 956 × 440. Check there is no sideways scroll, every nav link reaches its section, and the contact form shows errors for empty fields.
- Lighthouse CI with a budget, so a heavy new model or image fails the build.

### Upgrades

- Tailwind 3.3 to 3.4 (adds `h-svh` and `h-dvh` classes, used in the mobile fix).
- Vite to the current major (from Phase 1).
- Optional: write new components in TypeScript. It helps a little on a backend profile, so do it last.

## Timeline and checklist

About 5 weeks at evenings-and-weekends pace, all of it a static React site on your current Vercel setup. Phases 1 and 2 alone (2 weeks) fix most of what hurts you today.

**Week 1: stop the bleeding**

- [x] Add a lite mode for touch screens: static hero image, icon grid instead of 12 balls, Earth loads only on scroll
- [x] Compress 3D models and the hero background (target under 2 MB total)
- [x] Replace `h-screen`, add `viewport-fit=cover`, fix landscape layout
- [x] Fix the Work nav link, menu button, `<p>` inside `<p>`, and the GitHub link on cards
- [ ] Lock the EmailJS recipient, add an allowed domain and rate limit, rotate the key
- [x] Add `vercel.json` security headers; run `npm audit fix`
- [ ] Test on your iPhone (portrait and landscape) with Safari Web Inspector

**Week 2: content**

- [x] Rewrite hero, About and nav title to the senior backend headline
- [x] Fix the skills list, typos, company names and dates against your resume
- [ ] Rewrite the SalesLoft and Cornerstone bullets with numbers
- [ ] Add resume PDF, LinkedIn, GitHub, email and Credly badge
- [ ] Add meta description and link-preview image; replace the README

**Weeks 3 to 5: new features**

- [ ] Skills by category with click-to-filter experience (week 3)
- [ ] Resume page built from `constants/index.js`, with print styles (week 3)
- [ ] Certifications row, latest GitHub repos, open-to-work banner, analytics (week 3)
- [ ] Case-study page for SalesLoft conversation sync, then Cornerstone SSO (week 4)
- [x] `vercel.json` rewrite so case-study links work on refresh (week 4)
- [x] Move old projects to an "Earlier work" row (week 4)
- [ ] First two write-ups (week 5)
- [ ] GitHub Actions, the Playwright iPhone test and a Lighthouse budget (week 5)

**After that:** more write-ups, the lite mode switch, and TypeScript for new components.
