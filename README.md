<div align="center">

# Manu Bharadwaj

**Software engineer by profession. Builder by instinct.**

An interactive portfolio about the projects, people, and ideas behind the code.

*Not just a collection of links. A little world you can explore.*

[The experience](#-the-experience) · [Meet Nova](#-meet-nova) · [Engineering](#-under-the-hood) · [Run locally](#-run-it-locally) · [Projects](#-featured-projects)

</div>

---

## ✦ The story

Most portfolios answer one question: “What have you built?”

I wanted mine to answer a few more:

- **How do you think about a product?** Through clear, approachable explanations of what happens behind the interface.
- **What does your work feel like?** Through motion, sound, interaction, and playful details.
- **What have you learned?** Through projects spanning full-stack development, architecture, real-time systems, authentication, and more.

This website is my personal space on the internet: part engineering showcase, part interactive experience, and part invitation to start a conversation.

> **The design principle:** Make the experience memorable, but make the engineering understandable.

### At a glance

| | |
|---|---|
| **4 main pages** | Home, About, Portfolio, Contact |
| **12 featured builds** | Each linked to its own source repository |
| **1 interactive guide** | Nova, a character who accompanies parts of the experience |
| **3 architecture layers** | Screen → Engine → Storage |
| **1 mini-game** | StackRush, a playful way to classify technologies |
| **A real frontend codebase** | React, JavaScript, CSS, browser APIs, and integrations |

> **A useful distinction:** This repository contains the portfolio website. The twelve showcased applications are separate projects linked from the portfolio; their backend stacks are not dependencies of this website.

---

## ◇ The experience

<table>
<tr><td width="50%" valign="top">

### 01 / Home
**An introduction with personality.**

An animated landing experience introduces my work and interests. Custom visual components, transitions, and Nova-themed interactions turn the opening page into more than a résumé headline.

**Explore:** Home ↗

</td><td width="50%" valign="top">

### 02 / About
**The person behind the commits.**

A closer look at my background, work experience, skills, and approach to software engineering. The page includes responsive typography, an interactive skill presentation, and narration-related components.

**Explore:** About ↗

</td></tr>
<tr><td width="50%" valign="top">

### 03 / Portfolio
**Projects you can actually play with.**

A draggable deck of project cards. Flip a card to understand its architecture, browse with arrow keys, jump using thumbnails, shuffle the lineup, and try StackRush.

**Explore:** Portfolio ↗

</td><td width="50%" valign="top">

### 04 / Contact
**An invitation to connect.**

Choose a reason for reaching out (hiring, collaboration, a question, or just hello), then send a message through the EmailJS-powered contact experience. Nova adds animated feedback.

**Explore:** Contact ↗

</td></tr>
</table>

### Small interactions, deliberate details

| Detail | Why it exists |
|---|---|
| Page transitions | Help movement between sections feel continuous. |
| Scroll progress indicator | Gives subtle feedback about your place on the page. |
| Pointer-responsive visuals | Make parts of the interface feel tactile. |
| Sound toggle | Lets visitors decide whether they want interface audio. |
| Reduced-motion handling | Provides alternative behavior in supported animated interactions. |
| Project freshness | Shows a human-readable last-push date when GitHub data is available. |
| Contextual narration | Helps explain projects without requiring a wall of technical text. |

---

## ✧ Meet Nova

<div align="center">

<img src="https://i.postimg.cc/C5QfxS7r/Nova-Tech-Assistant-Mascot.png" alt="Nova, the portfolio's tech assistant mascot" width="280" />

*Nova, your guide through the portfolio.*

</div>

**Nova is the portfolio’s interactive character, not a generic chatbot bolted onto a landing page.**

Nova appears in multiple experiences, with context-specific dialogue, animation, and media behavior. On the project deck, she comments on the selected build. In the contact experience, she participates in the visual delivery sequence. Other sections include their own narration and character components.

### How the project-deck voice works

```mermaid
flowchart TD
    A[Visitor selects a project] --> B[Choose Nova's matching dialogue]
    B --> C{Recorded audio available?}
    C -->|Yes| D[Play audio clip]
    C -->|No / fallback| E[Browser speech / text timing]
    D --> F[Analyze audio or read cached track]
    E --> G[Build timed word and mouth cues]
    F --> H[Update mouth pose]
    G --> H
    H --> I[Render Nova and synchronize captions]
```

The source includes `NovaFaceImage`, `Novadeck`, and `novaLipSync` for the project-deck experience. The lip-sync module is deliberately independent of React, so the timing and audio logic can be understood separately from the UI.

### Lip sync, without the jargon

When Nova speaks, the mouth should not simply open and close at random. The animation estimates how open, how wide or rounded, and how much teeth or tongue detail should appear.

The engine uses four main pose values:

| Value | Meaning |
|---|---|
| `jaw` | How open the mouth is |
| `shape` | Rounded (“oo”) versus wide (“ee”) |
| `fric` | Teeth-focused sounds such as “s” and “f” |
| `tongue` | Tongue-raised sounds such as “t”, “d”, and “l” |

**Recorded-audio path:** Audio is decoded and analyzed in short frames. A 1,024-point FFT estimates frequency energy; loudness, vowel-like characteristics, and sibilance are converted into a time-indexed animation track. Playback samples the track at the audio position, with interpolation and smoothing.

**Text-timing path:** Words are split into letter-based sound approximations (visemes), assigned durations, and converted into keyframes. Browser speech boundary events can re-anchor the timeline to the actual spoken words.

> **Why both paths?** Recorded speech can drive more audio-specific motion; text timing provides a useful fallback when pre-analyzed audio is unavailable.

*The mouth motion is an approximation based on signal features and text, not phoneme-perfect speech recognition.*

---

## ▣ The project deck

The portfolio page is designed around exploration rather than endless scrolling.

### How to use it

1. **Browse:** Use the previous/next buttons, left/right arrow keys, or drag the front card horizontally.
2. **Flip:** Tap or click the front card to see the technology breakdown.
3. **Watch:** Run the simple architecture walkthrough on the reverse side.
4. **Discover:** Shuffle the deck or jump to a project from the thumbnail lineup.
5. **Explore further:** Follow the project link to its dedicated GitHub repository.

### The three-layer model

Every showcased project is translated into three understandable categories:

```mermaid
flowchart LR
    A[The screen<br/>What the user interacts with] --> B[The engine<br/>Where application logic runs]
    B --> C[The storage<br/>Where data is kept]
    C -. Results return .-> A
```

| Layer | Plain-English explanation | Examples from featured projects |
|---|---|---|
| **Screen** | The interface a person sees and uses | React, Angular, Next.js |
| **Engine** | Services and logic that process actions | Spring Boot, Django, Node.js, Express |
| **Storage** | Systems that remember application data | MySQL, SQLite, MongoDB |

The classification is driven by project metadata and the `STACKS`, `SCREEN`, and `STORE` mappings in the portfolio page. It is a teaching model, not a claim that every production system has only three components.

### StackRush: learning by playing

StackRush is a small interactive game connected to the current project. It asks visitors to sort technologies into the screen, engine, and storage categories. The implementation includes keyboard mappings (`1`, `2`, `3`), a score goal, lives, project-specific visual palettes, and sound feedback.

The point is simple: understanding a stack should feel less like memorizing a list and more like recognizing what each part actually does.

---

## ↗ Featured projects

These are the twelve projects currently defined in `src/content_option.jsx`. The portfolio presents each with a description, screenshot, and repository link.

| # | Project | Main technologies | Source |
|---|---|---|---|
| 01 | **URL Shortener Service**: link shortening and redirects | React, Spring Boot, MySQL | Repository |
| 02 | **Inshorts Clone**: news-focused application | React, Node.js, Express, MongoDB | Repository |
| 03 | **Google Docs Clone**: collaborative document experience | React, Node.js, Express, MongoDB, Socket.IO | Repository |
| 04 | **Expense Splitter**: shared expense calculations | React, Django, SQLite | Repository |
| 05 | **Mr Authy**: authentication and account recovery | React, Spring Boot, MySQL | Repository |
| 06 | **Bharadwaj AI Chatbot**: conversational application | React, Django, SQLite | Repository |
| 07 | **Cricket Info**: cricket information interface | Angular, Spring Boot, MySQL | Repository |
| 08 | **Student Details App**: student CRUD workflow | React, Spring Boot, MySQL | Repository |
| 09 | **Recipe Management**: recipe content application | React, Node.js, Express, MongoDB | Repository |
| 10 | **Next.js CRUD Notes**: note management | Next.js, MongoDB | Repository |
| 11 | **MEAN Task Management**: task workflows | Angular, Node.js, Express, MongoDB | Repository |
| 12 | **E-Shop**: ecommerce experience | React, Sanity.io / Content Lake | Repository |

*Technologies above describe the showcased applications as mapped in the portfolio source. See each linked repository for its implementation, dependencies, and setup instructions.*

---

## ⚙ Under the hood

### Technology choices

| Area | Used in this repository | Purpose |
|---|---|---|
| UI framework | React 18 | Component-driven interface and state |
| Language | JavaScript / JSX | Application behavior and rendering |
| Styling | CSS, Bootstrap 5, React Bootstrap | Layout, visual design, responsive UI |
| Routing | React Router | Home, About, Portfolio, Contact navigation |
| Transitions | React Transition Group | Animated route changes |
| Icons | React Icons | Consistent iconography |
| Document metadata | React Helmet Async | Per-page titles and descriptions |
| Contact delivery | EmailJS | Browser-to-email contact integration |
| Animation / media | Lottie React, browser audio/video APIs | Character and interface experiences |
| PDF support | PDF.js (`pdfjs-dist`) | PDF-related UI capability in the dependency set |
| Analytics | Vercel Analytics | Site analytics integration |
| Tooling | Create React App / `react-scripts` | Local development and production builds |
| Formatting | Prettier | Code formatting |

The dependency list also includes `typewriter-effect`, `web-vitals`, and other supporting packages. A dependency’s presence does not mean it is loaded on every page.

### High-level architecture

```mermaid
flowchart TD
    U[Visitor / browser] --> R[React application]
    R --> RT[React Router + page transitions]
    RT --> H[Home]
    RT --> A[About]
    RT --> P[Portfolio]
    RT --> C[Contact]
    DATA[src/content_option.jsx] --> H
    DATA --> A
    DATA --> P
    DATA --> C
    P --> N[Nova deck + lip-sync]
    P --> G[StackRush]
    P --> GH[GitHub API: last push metadata]
    C --> E[EmailJS service]
    R --> VA[Vercel Analytics]
```

> **The central idea:** Page components own their presentation and interaction, while `src/content_option.jsx` holds reusable content such as profile text, skills, work history, project metadata, social links, and contact configuration.

### Important files and responsibilities

```text
My-Current-Portfolio/
├── package.json                 # Dependencies, scripts, Node version
├── public/
│   ├── project-images/          # Screenshots referenced by the project catalog
│   └── audio/                   # Media assets used by narration experiences
└── src/
    ├── index.js                 # React root
    ├── content_option.jsx       # Central portfolio content/configuration
    ├── app/
    │   ├── App.jsx              # App shell, loader, progress, analytics
    │   └── routes.jsx           # Four main routes and transitions
    ├── pages/
    │   ├── home/                # Landing experience
    │   ├── about/
    │   │   ├── index.jsx        # About page
    │   │   ├── Narrator.jsx     # Narration controls
    │   │   └── SkillOrb.jsx     # Skill visualization
    │   ├── portfolio/
    │   │   ├── index.jsx        # Project reel and architecture cards
    │   │   ├── Novadeck.jsx     # Nova's project commentary
    │   │   ├── NovaFaceImage.jsx# Nova portrait presentation
    │   │   ├── novaLipSync.js   # Audio analysis / viseme timeline / driver
    │   │   └── StackRush.jsx    # Technology-sorting game
    │   └── contact/
    │       ├── index.jsx        # Contact page and form
    │       └── Nova.jsx         # Contact-specific Nova experience
    └── components/              # Shared UI elements
```

*This is a curated map of the main files, not an exhaustive repository tree. Exact asset availability and additional styles/components depend on the checked-out revision.*

### What happens when you open the website?

1. `src/index.js` mounts the React application.
2. `src/app/App.jsx` sets up the application shell, router, shared UI, and analytics.
3. `src/app/routes.jsx` maps `/`, `/about`, `/portfolio`, and `/contact` to their pages.
4. Each page renders its components and reads shared content from `src/content_option.jsx` where needed.
5. Interactions update React state or browser-side animation values. Some features additionally use browser audio APIs, GitHub’s public API, or EmailJS.

### How GitHub “Updated … ago” works

The portfolio extracts the owner/repository pair from a project’s GitHub URL and requests public repository metadata from `api.github.com`. The latest push timestamp is displayed as relative time, when available. Results are cached in browser `localStorage` for six hours to avoid unnecessary repeated requests.

*This indicator can be unavailable when a request fails or the API is rate-limited; it is a convenience feature, not a deployment-health monitor.*

---

## ⌘ Run it locally

### Prerequisites

- **Node.js 24.x**, matching the repository’s `engines.node` declaration.
- **npm** (included with Node.js), or Yarn if preferred.
- **Git** and a modern browser.

### 1. Clone

```bash
git clone https://github.com/Manu577228/My-Current-Portfolio.git
cd My-Current-Portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm start
```

Create React App normally serves the development site at `http://localhost:3000`.

### 4. Build for production

```bash
npm run build
```

The optimized static build is written to `build/`.

### Other available scripts

| Command | Action |
|---|---|
| `npm start` | Start the development server |
| `npm run build` | Create a production build |
| `npm test` | Start the React test runner |
| `npm run eject` | Expose CRA configuration (irreversible; use carefully) |
| `npm run predeploy` | Build and copy `index.html` to `404.html` |
| `npm run deploy` | Invoke `gh-pages` publishing command |

> **Deployment note:** The project is linked to a Vercel-hosted site. The `deploy` script targets a GitHub Pages-style workflow and should not be confused with Vercel deployment. If you use that script, confirm the `gh-pages` CLI and target branch are configured first.

---

## ◇ Make it your own

The main customization entry point is `src/content_option.jsx`.

| Want to change… | Edit… |
|---|---|
| Your name and browser metadata | `logotext`, `meta` |
| Home introduction | `introdata` |
| About text | `dataabout` |
| Experience timeline | `worktimeline` |
| Skills | `skills` |
| Project catalog | `dataportfolio` |
| Email form configuration | `contactConfig` |
| Social profile links | `socialprofils` |

### Add a project

Add an entry to `dataportfolio`:

```js
{
  title: "My New Project",
  img: "/project-images/my-new-project.png",
  description: "What it solves, how it works, and why it matters.",
  link: "https://github.com/your-name/my-new-project",
}
```

Then place the corresponding image in `public/project-images/`. For accurate architecture labels, add a matching technology mapping to `STACKS` in `src/pages/portfolio/index.jsx`, or provide a `stack` array on the project record. If Nova should narrate it, add matching dialogue/media configuration to `Novadeck.jsx`.

### Configure the contact form

The contact page uses EmailJS identifiers from `contactConfig`:

```js
const contactConfig = {
  YOUR_EMAIL: "you@example.com",
  YOUR_SERVICE_ID: "your_service_id",
  YOUR_TEMPLATE_ID: "your_template_id",
  YOUR_PUBLIC_KEY: "your_public_key",
};
```

These values are illustrative placeholders, not the repository’s actual identifiers. Set up a service and template in EmailJS, ensure the template fields match the form, and configure allowed origins, quotas, and anti-spam protections in the EmailJS dashboard.

> **Security reminder:** A client-side EmailJS public key is intended to be public. Never place private API keys, account passwords, or other secrets in browser-delivered source code.

### Audio and media

The project-deck narration references media under `public/audio/projects/`. Other narration experiences may use their own media directories and fallbacks. When changing a dialogue line, keep its text, file mapping, and any generated audio in sync.

---

## ♿ Thoughtful engineering

### Accessibility

The source includes several accessibility-minded patterns: labeled controls, semantic sections, keyboard navigation on the portfolio deck, `aria-live` narration/status text, and reduced-motion checks in selected experiences.

*These are implemented considerations, not a claim of a completed WCAG audit. Before shipping major changes, test keyboard-only navigation, screen-reader output, focus management, color contrast, and motion preferences.*

### Performance

A highly animated site has to earn its visual complexity. Relevant choices in the code include:

- `requestAnimationFrame`-driven visual updates for responsive motion.
- Audio analysis that can be performed ahead of playback rather than repeatedly recomputed during rendering.
- Browser-side caching for GitHub metadata.
- Reduced-motion behavior for some animated interactions.
- A session-based loader state to avoid replaying the initial experience unnecessarily.

**Potential next steps:** audit asset sizes, lazy-load heavier page/media components, measure Core Web Vitals, and test on low-powered mobile devices.

### Browser support and fallbacks

Some features depend on browser capabilities such as Web Audio, speech synthesis, local storage, or autoplay permissions. The code includes fallbacks in several places, but the experience may differ by device and browser. If audio does not start, try a direct user interaction first; browsers often block autoplay until a gesture.

---

## 🔧 Troubleshooting

<details>
<summary><strong>The project doesn’t start</strong></summary>

Confirm your Node version and install dependencies again:

```bash
node --version
npm install
npm start
```

Check the first terminal error rather than the last cascade of build errors.

</details>

<details>
<summary><strong>A project image is missing</strong></summary>

Check that the file exists in `public/project-images/` and that the `img` path in `dataportfolio` matches its filename exactly, including capitalization.

</details>

<details>
<summary><strong>Nova is silent</strong></summary>

Check the sound toggle, browser autoplay restrictions, speaker settings, and any referenced audio files. Recorded-audio and browser-speech behavior can vary across browsers.

</details>

<details>
<summary><strong>The contact form doesn’t send</strong></summary>

Verify EmailJS service/template/public-key configuration, template variable names, allowed origins, and quota limits. Inspect the browser console and network request for the actual failure.

</details>

<details>
<summary><strong>GitHub update dates don’t appear</strong></summary>

The project must link to a recognizable GitHub repository, and the public GitHub API request must succeed. Rate limits, network restrictions, or unavailable metadata can prevent the indicator from appearing.

</details>

<details>
<summary><strong>A direct page refresh returns 404 in production</strong></summary>

This is a client-routed single-page application. Configure the hosting platform to serve `index.html` for application routes such as `/portfolio` and `/about`. Vercel and GitHub Pages use different rewrite/fallback mechanisms.

</details>

---

## ✨ Where it could go next

*These are ideas for future improvement, not features claimed to exist today.*

- [ ] Add automated component and interaction tests for the project deck.
- [ ] Introduce end-to-end tests for navigation and contact flow.
- [ ] Measure and optimize Core Web Vitals on mobile.
- [ ] Add a documented media-generation workflow for Nova’s voice clips.
- [ ] Perform a full keyboard and screen-reader accessibility audit.
- [ ] Add CI checks for linting, tests, and production builds.
- [ ] Publish design notes explaining the animation and interaction decisions.

---

## ♡ About the creator

I’m **Manu Bharadwaj**, a software engineer interested in full-stack development, system design, algorithms, and building products that people actually enjoy using.

I also create programming and DSA content on YouTube. This portfolio brings those interests together: engineering that works, explanations that make sense, and interfaces with a little personality.

<div align="center">

**Thanks for visiting.**

If something here sparks an idea, let’s build something worth talking about.

[Back to top ↑](#manu-bharadwaj)

</div>

---

## License and attribution

© 2026 Manu Bharadwaj. This README does not grant a software license. Refer to the repository’s license file, if present, for permissions to use, modify, or redistribute the code. Third-party libraries, media, and other assets retain their respective licenses and terms.
