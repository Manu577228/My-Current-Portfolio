<div align="center">

# Manu Bharadwaj | Interactive Engineering Portfolio

**A personal website, interactive project explorer, voice-guided experience and recruiter evidence deck.**

[Explore the live portfolio](https://manu-bharadwaj-portfolio.vercel.app/) · [GitHub](https://github.com/Manu577228) · [YouTube](https://www.youtube.com/@code-with-Bharadwaj)

![React](https://img.shields.io/badge/React-18-2563eb) ![JavaScript](https://img.shields.io/badge/JavaScript-ES-f59e0b) ![Node](https://img.shields.io/badge/Node-24-047857) ![Documentation](https://img.shields.io/badge/Architecture-Engineering-7c3aed)

</div>

> Documentation scope: this is a source-informed draft based on the current README, repository inventory and selected source files on `main`. It is not a completed line-by-line audit or runtime test. Statements about showcased systems describe portfolio content, not independent verification of those systems. Proposed improvements are explicitly identified.

## Contents

- [02. Executive summary](#02-executive-summary)
- [03. Product vision](#03-product-vision)
- [04. Reading guide](#04-reading-guide)
- [05. Feature matrix](#05-feature-matrix)
- [06. Route reference](#06-route-reference)
- [07. Application architecture](#07-application-architecture)
- [08. System diagrams](#08-system-diagrams)
- [09. Directory structure](#09-directory-structure)
- [10. Technology stack](#10-technology-stack)
- [11. Home experience](#11-home-experience)
- [12. About experience](#12-about-experience)
- [13. Portfolio deck](#13-portfolio-deck)
- [14. StackRush](#14-stackrush)
- [15. Nova and lip synchronization](#15-nova-and-lip-synchronization)
- [16. Recruiter Mode](#16-recruiter-mode)
- [17. Contact experience](#17-contact-experience)
- [18. Content model](#18-content-model)
- [19. Project showcase](#19-project-showcase)
- [20. Animation engineering](#20-animation-engineering)
- [21. Browser storage](#21-browser-storage)
- [22. Media architecture](#22-media-architecture)
- [23. PDF and resume](#23-pdf-and-resume)
- [24. External integrations](#24-external-integrations)
- [25. Security and privacy](#25-security-and-privacy)
- [26. Accessibility](#26-accessibility)
- [27. Performance](#27-performance)
- [28. SEO and metadata](#28-seo-and-metadata)
- [29. Responsive design](#29-responsive-design)
- [30. Installation](#30-installation)
- [31. Deployment](#31-deployment)
- [32. Script reference](#32-script-reference)
- [33. Error handling](#33-error-handling)
- [34. Testing strategy](#34-testing-strategy)
- [35. Troubleshooting](#35-troubleshooting)
- [36. Modification guide](#36-modification-guide)
- [37. Engineering tradeoffs](#37-engineering-tradeoffs)
- [38. Known limitations](#38-known-limitations)
- [39. Roadmap](#39-roadmap)
- [40. Learning guide](#40-learning-guide)
- [41. Interview guide](#41-interview-guide)
- [42. Author](#42-author)
- [43. Contribution guide](#43-contribution-guide)
- [44. License and attribution](#44-license-and-attribution)
- [45. Final summary](#45-final-summary)

## 02. Executive summary

The application is a browser-based React portfolio. Five named routes present different views of the same professional identity. The application is not itself a Spring Boot, Django or MongoDB service; those technologies belong to showcased projects.

**Source reference:** [`src/app/routes.jsx`](src/app/routes.jsx).

## 03. Product vision

Make engineering work understandable through interaction rather than a static collection of links. Offer an expressive exploration path and a recruiter-focused path. Keep the professional evidence accessible even when decorative motion or media fails.

**Source reference:** [`src/pages/home/index.jsx`](src/pages/home/index.jsx).

## 04. Reading guide

Start with the route and architecture chapters for orientation. Read the feature chapters for implementation details, then the operational chapters before making changes. Links point to repository-relative files and work when this document is placed at the root.

**Source reference:** [`src/app/App.jsx`](src/app/App.jsx).

## 05. Feature matrix

Home introduces the author and exposes panels and evidence. About presents professional history and skills. Portfolio provides a project deck, narration and StackRush. Recruiter Mode provides a dedicated evidence-oriented view. Contact provides message composition and delivery feedback.

**Source reference:** [`src/app/routes.jsx`](src/app/routes.jsx).

## 06. Route reference

`/` mounts Home; `/about` mounts About; `/portfolio` mounts Portfolio; `/recruiter` mounts RecruiterMode; `/contact` mounts ContactUs. The wildcard route mounts Home. The transition group keys transitions by location key, with 400 ms enter and exit timeouts and unmount-on-exit.

**Source reference:** [`src/app/routes.jsx`](src/app/routes.jsx).

## 07. Application architecture

ReactDOM.createRoot mounts App into the root element. App imports Bootstrap CSS, BrowserRouter, AppRoutes, Headermain, Loader and Vercel Analytics. The routing module renders shared Socialicons beside the animated routes.

**Source reference:** [`src/index.js`](src/index.js).

```mermaid
flowchart TD
    N0["Browser"]
    N1["React root"]
    N2["App shell"]
    N3["Router"]
    N4["Five pages"]
    N5["Shared social icons"]
    N0 --> N1
    N1 --> N2
    N2 --> N3
    N3 --> N4
    N3 --> N5
    style N0 fill:#2563eb,stroke:#94a3b8,color:#ffffff
    style N1 fill:#7c3aed,stroke:#94a3b8,color:#ffffff
    style N2 fill:#047857,stroke:#94a3b8,color:#ffffff
    style N3 fill:#b45309,stroke:#94a3b8,color:#ffffff
    style N4 fill:#be185d,stroke:#94a3b8,color:#ffffff
    style N5 fill:#2563eb,stroke:#94a3b8,color:#ffffff
```

## 08. System diagrams

The diagrams describe logical boundaries rather than independently deployed services. Browser components share a runtime; external services are separate trust boundaries.

**Source reference:** [`src/app/App.jsx`](src/app/App.jsx).

```mermaid
flowchart TD
    N0["Visitor"]
    N1["Browser UI"]
    N2["GitHub API"]
    N3["EmailJS"]
    N4["Analytics"]
    N5["PDF CDN"]
    N0 --> N1
    N1 --> N2
    N1 --> N3
    N1 --> N4
    N1 --> N5
    style N0 fill:#2563eb,stroke:#94a3b8,color:#ffffff
    style N1 fill:#7c3aed,stroke:#94a3b8,color:#ffffff
    style N2 fill:#047857,stroke:#94a3b8,color:#ffffff
    style N3 fill:#b45309,stroke:#94a3b8,color:#ffffff
    style N4 fill:#be185d,stroke:#94a3b8,color:#ffffff
    style N5 fill:#2563eb,stroke:#94a3b8,color:#ffffff
```

## 09. Directory structure

The source tree is organized around app, Loader, header, hooks, components and pages. Page directories contain local behavior, styling and data. Historical `.original` files should not be treated as active code without checking imports.

**Source reference:** [`src`](src).

## 10. Technology stack

The manifest declares React 18, React Router DOM 7.18.5, Bootstrap 5.2.3, React Bootstrap 2.7, React Transition Group 4.4.2, EmailJS 3.2, PDF.js distribution 6.5.438, Vercel Analytics 2.0.1, Lottie React 2.4.1, CRA react-scripts 5.0.1 and Prettier 3.10.1. These are declared versions or ranges, not resolved lockfile versions.

**Source reference:** [`package.json`](package.json).

## 11. Home experience

Home imports PortraitGate, HomeNova, SupportPanel, HirePanel, ProofBoard and RecruiterBeacon. Local state tracks notes and the active panel. HOME_CAPABILITIES and HOME_DECK provide presentation data. The proof board data links to programming profiles and the portfolio.

**Source reference:** [`src/pages/home/index.jsx`](src/pages/home/index.jsx).

```mermaid
flowchart TD
    N0["Home"]
    N1["PortraitGate"]
    N2["HomeNova"]
    N3["ProofBoard"]
    N4["RecruiterBeacon"]
    N5["Support / Hire panels"]
    N0 --> N1
    N0 --> N2
    N0 --> N3
    N0 --> N4
    N0 --> N5
    style N0 fill:#2563eb,stroke:#94a3b8,color:#ffffff
    style N1 fill:#7c3aed,stroke:#94a3b8,color:#ffffff
    style N2 fill:#047857,stroke:#94a3b8,color:#ffffff
    style N3 fill:#b45309,stroke:#94a3b8,color:#ffffff
    style N4 fill:#be185d,stroke:#94a3b8,color:#ffffff
    style N5 fill:#2563eb,stroke:#94a3b8,color:#ffffff
```

## 12. About experience

About reads dataabout, worktimeline and skills from central content. Narrator and SkillOrb are imported. Sentence groups are memoized and animation work uses requestAnimationFrame. Refs track text, progress, cursor and marquee elements.

**Source reference:** [`src/pages/about/index.jsx`](src/pages/about/index.jsx).

```mermaid
flowchart TD
    N0["About"]
    N1["Shared content"]
    N2["Narrator"]
    N3["SkillOrb"]
    N4["Animation refs"]
    N0 --> N1
    N0 --> N2
    N0 --> N3
    N0 --> N4
    style N0 fill:#2563eb,stroke:#94a3b8,color:#ffffff
    style N1 fill:#7c3aed,stroke:#94a3b8,color:#ffffff
    style N2 fill:#047857,stroke:#94a3b8,color:#ffffff
    style N3 fill:#b45309,stroke:#94a3b8,color:#ffffff
    style N4 fill:#be185d,stroke:#94a3b8,color:#ffffff
```

## 13. Portfolio deck

The portfolio memoizes projects and tracks current index, flip state, walkthrough step, drag state and mute preference. STACKS, SCREEN and STORE support technology classification. STEP_MS is 1500 and THROW is 90; exact gesture semantics require reading the complete handlers.

**Source reference:** [`src/pages/portfolio/index.jsx`](src/pages/portfolio/index.jsx).

```mermaid
flowchart TD
    N0["Project data"]
    N1["Memoized deck"]
    N2["Current card"]
    N3["Flip / walkthrough"]
    N4["Nova"]
    N5["StackRush"]
    N0 --> N1
    N1 --> N2
    N2 --> N3
    N2 --> N4
    N2 --> N5
    style N0 fill:#2563eb,stroke:#94a3b8,color:#ffffff
    style N1 fill:#7c3aed,stroke:#94a3b8,color:#ffffff
    style N2 fill:#047857,stroke:#94a3b8,color:#ffffff
    style N3 fill:#b45309,stroke:#94a3b8,color:#ffffff
    style N4 fill:#be185d,stroke:#94a3b8,color:#ffffff
    style N5 fill:#2563eb,stroke:#94a3b8,color:#ffffff
```

## 14. StackRush

The game declares GOAL = 16 and LIVES = 3. A canvas ref and animation loop drive the experience; React state exposes the HUD. Per-project best scores use `gm-best:` followed by the project title. Sound respects `pf-muted`.

**Source reference:** [`src/pages/portfolio/StackRush.jsx`](src/pages/portfolio/StackRush.jsx).

```mermaid
flowchart TD
    N0["Project"]
    N1["Game loop"]
    N2["Canvas"]
    N3["HUD"]
    N4["Local best score"]
    N0 --> N1
    N1 --> N2
    N1 --> N3
    N1 --> N4
    style N0 fill:#2563eb,stroke:#94a3b8,color:#ffffff
    style N1 fill:#7c3aed,stroke:#94a3b8,color:#ffffff
    style N2 fill:#047857,stroke:#94a3b8,color:#ffffff
    style N3 fill:#b45309,stroke:#94a3b8,color:#ffffff
    style N4 fill:#be185d,stroke:#94a3b8,color:#ffffff
```

## 15. Nova and lip synchronization

The portfolio lip-sync module exports analyzeSamples, analyzeAudio, parseText, wordVisemes, buildTimeline and LipDriver. Constants specify a 1024-point FFT, 10 ms hop and 35 ms lead. Frequency bands are 90, 300, 800, 2000, 4500 and 9000 Hz. The existing README describes jaw, shape, fric and tongue pose values and recorded-audio and text-timing paths.

**Source reference:** [`src/pages/portfolio/novaLipSync.jsx`](src/pages/portfolio/novaLipSync.jsx).

```mermaid
flowchart TD
    N0["Audio samples"]
    N1["FFT features"]
    N2["Pose track"]
    N3["LipDriver"]
    N4["Nova face"]
    N5["Text timeline"]
    N0 --> N1
    N1 --> N2
    N2 --> N3
    N3 --> N4
    N5 --> N3
    style N0 fill:#2563eb,stroke:#94a3b8,color:#ffffff
    style N1 fill:#7c3aed,stroke:#94a3b8,color:#ffffff
    style N2 fill:#047857,stroke:#94a3b8,color:#ffffff
    style N3 fill:#b45309,stroke:#94a3b8,color:#ffffff
    style N4 fill:#be185d,stroke:#94a3b8,color:#ffffff
    style N5 fill:#2563eb,stroke:#94a3b8,color:#ffffff
```

## 16. Recruiter Mode

RecruiterMode imports useSearchParams, shared project data and resume constants. It tracks technology, query, kind, preferences, panel, command palette, active section, copy feedback and notes. It memoizes projects and top technologies. Recruiter data includes professional experience, statistics, skills, open-source work and education.

**Source reference:** [`src/pages/recruiter/RecruiterMode.jsx`](src/pages/recruiter/RecruiterMode.jsx).

```mermaid
flowchart TD
    N0["Recruiter data"]
    N1["RecruiterMode"]
    N2["Search and filters"]
    N3["Evidence view"]
    N4["Preferences"]
    N5["Resume"]
    N0 --> N1
    N1 --> N2
    N2 --> N3
    N1 --> N4
    N1 --> N5
    style N0 fill:#2563eb,stroke:#94a3b8,color:#ffffff
    style N1 fill:#7c3aed,stroke:#94a3b8,color:#ffffff
    style N2 fill:#047857,stroke:#94a3b8,color:#ffffff
    style N3 fill:#b45309,stroke:#94a3b8,color:#ffffff
    style N4 fill:#be185d,stroke:#94a3b8,color:#ffffff
    style N5 fill:#2563eb,stroke:#94a3b8,color:#ffffff
```

## 17. Contact experience

ContactUs imports EmailJS, central contact configuration, Nova and NovaContact. It tracks form data, sent state, button feedback, selected topic, last sent content and Nova state. Refs hold timers and animation-related elements; energy and level refs support visual feedback.

**Source reference:** [`src/pages/contact/index.jsx`](src/pages/contact/index.jsx).

```mermaid
flowchart TD
    N0["Visitor"]
    N1["Form state"]
    N2["EmailJS integration"]
    N3["Delivery feedback"]
    N4["Nova state"]
    N0 --> N1
    N1 --> N2
    N2 --> N3
    N3 --> N4
    style N0 fill:#2563eb,stroke:#94a3b8,color:#ffffff
    style N1 fill:#7c3aed,stroke:#94a3b8,color:#ffffff
    style N2 fill:#047857,stroke:#94a3b8,color:#ffffff
    style N3 fill:#b45309,stroke:#94a3b8,color:#ffffff
    style N4 fill:#be185d,stroke:#94a3b8,color:#ffffff
```

## 18. Content model

Central content is consumed by Home, About, Portfolio, Contact and Recruiter Mode. Separate page-local modules hold specialized presentation data. A change to project identity can affect the deck, narration, technology mappings and recruiter evidence.

**Source reference:** [`src/content_option.jsx`](src/content_option.jsx).

```mermaid
flowchart TD
    N0["Central content"]
    N1["Home"]
    N2["About"]
    N3["Portfolio"]
    N4["Recruiter"]
    N5["Contact"]
    N0 --> N1
    N0 --> N2
    N0 --> N3
    N0 --> N4
    N0 --> N5
    style N0 fill:#2563eb,stroke:#94a3b8,color:#ffffff
    style N1 fill:#7c3aed,stroke:#94a3b8,color:#ffffff
    style N2 fill:#047857,stroke:#94a3b8,color:#ffffff
    style N3 fill:#b45309,stroke:#94a3b8,color:#ffffff
    style N4 fill:#be185d,stroke:#94a3b8,color:#ffffff
    style N5 fill:#2563eb,stroke:#94a3b8,color:#ffffff
```

## 19. Project showcase

The existing README identifies twelve showcased applications. Their technology stacks are descriptions of external projects and should not be confused with the portfolio dependencies. Recruiter data describes a newer PostgreSQL deployment for Expense Splitter while the older README lists SQLite; confirm the intended version before reconciling.

**Source reference:** [`src/pages/recruiter/recruiterData.jsx`](src/pages/recruiter/recruiterData.jsx).

| Project | Stack listed in existing README |
|---|---|
| URL Shortener | React, Spring Boot, MySQL |
| Inshorts Clone | React, Node, Express, MongoDB |
| Google Docs Clone | React, Node, Express, MongoDB, Socket.IO |
| Expense Splitter | React, Django, SQLite (older description) |
| Mr Authy | React, Spring Boot, MySQL |
| Bharadwaj AI Chatbot | React, Django, SQLite |
| Cricket Info | Angular, Spring Boot, MySQL |
| Student Details | React, Spring Boot, MySQL |
| Recipe Management | React, Node, Express, MongoDB |
| Next.js CRUD Notes | Next.js, MongoDB |
| MEAN Task Management | Angular, Node, Express, MongoDB |
| E-Shop | React, Sanity.io |

## 20. Animation engineering

App, About, Contact and StackRush use requestAnimationFrame. Route transitions use React Transition Group. Refs can hold transient animation values without requiring a React render for every frame. Cleanup and reduced-motion behavior should be verified per component.

**Source reference:** [`src/app/App.jsx`](src/app/App.jsx).

## 21. Browser storage

Portfolio reads and writes `pf-muted`; StackRush stores per-project best scores. The existing README describes a six-hour GitHub metadata cache and session-based loader behavior. Storage is browser-local and must not be treated as authoritative server state.

**Source reference:** [`src/pages/portfolio/index.jsx`](src/pages/portfolio/index.jsx).

```mermaid
flowchart TD
    N0["Browser"]
    N1["Mute preference"]
    N2["Game best score"]
    N3["Local storage"]
    N0 --> N1
    N0 --> N2
    N1 --> N3
    N2 --> N3
    style N0 fill:#2563eb,stroke:#94a3b8,color:#ffffff
    style N1 fill:#7c3aed,stroke:#94a3b8,color:#ffffff
    style N2 fill:#047857,stroke:#94a3b8,color:#ffffff
    style N3 fill:#b45309,stroke:#94a3b8,color:#ffffff
```

## 22. Media architecture

The repository contains recorded audio, video and image assets. Nova has page-specific implementations in Home, About, Portfolio and Contact. Asset paths, playback permissions and cleanup need to be checked when changing media.

**Source reference:** [`src/pages/portfolio/Novadeck.jsx`](src/pages/portfolio/Novadeck.jsx).

## 23. PDF and resume

Home panel data declares `/resume/Manu-Bharadwaj-Resume.pdf` and its download filename. PdfPages declares a PDF.js CDN version of 3.11.174, distinct from the manifest dependency range of 6.5.438. Recruiter Mode imports the resume constants.

**Source reference:** [`src/pages/home/PdfPages.jsx`](src/pages/home/PdfPages.jsx).

```mermaid
flowchart TD
    N0["Resume path"]
    N1["Home panels"]
    N2["PDF renderer"]
    N3["CDN"]
    N4["Recruiter view"]
    N0 --> N1
    N1 --> N2
    N2 --> N3
    N0 --> N4
    style N0 fill:#2563eb,stroke:#94a3b8,color:#ffffff
    style N1 fill:#7c3aed,stroke:#94a3b8,color:#ffffff
    style N2 fill:#047857,stroke:#94a3b8,color:#ffffff
    style N3 fill:#b45309,stroke:#94a3b8,color:#ffffff
    style N4 fill:#be185d,stroke:#94a3b8,color:#ffffff
```

## 24. External integrations

The portfolio source requests public GitHub repository metadata at api.github.com/repos. Contact imports EmailJS. App imports Vercel Analytics. PDF rendering references a CDN. These integrations have distinct failure and privacy considerations.

**Source reference:** [`src/pages/portfolio/index.jsx`](src/pages/portfolio/index.jsx).

## 25. Security and privacy

The repository inventory includes a tracked `.env` file. Its contents were not inspected or reproduced. Review whether it contains secrets, rotate any exposed credentials, and remove sensitive material from tracking and history where appropriate. Browser-delivered configuration is not a secret store.

**Source reference:** [`package.json`](package.json).

## 26. Accessibility

Recruiter Mode defines normal, large and extra-large size choices; calm preferences are passed to animation helpers. The existing README describes keyboard navigation and selected reduced-motion behavior. These are not evidence of WCAG compliance.

**Source reference:** [`src/pages/recruiter/RecruiterMode.jsx`](src/pages/recruiter/RecruiterMode.jsx).

## 27. Performance

The architecture includes animation loops, media assets, PDF rendering and external metadata requests. Measure actual loading and interaction costs before claiming performance gains. The recruiter data contains performance claims about separate projects, not measurements of this portfolio.

**Source reference:** [`src/pages/recruiter/recruiterData.jsx`](src/pages/recruiter/recruiterData.jsx).

## 28. SEO and metadata

Page modules import Helmet and HelmetProvider and consume shared meta data. Verify rendered titles and descriptions on each route. Client-side metadata does not guarantee that every crawler or social preview service executes JavaScript.

**Source reference:** [`src/pages/home/index.jsx`](src/pages/home/index.jsx).

## 29. Responsive design

Page-specific CSS and Bootstrap are part of the implementation. Responsive behavior should be verified across narrow screens, touch input, desktop and zoomed layouts rather than inferred from CSS filenames.

**Source reference:** [`src/pages/home/style.css`](src/pages/home/style.css).

## 30. Installation

The manifest requires Node 24.x. Clone with authorized GitHub access, install dependencies, and start the CRA development server. Prefer npm ci when the committed lockfile is valid and synchronized.

**Source reference:** [`package.json`](package.json).

```mermaid
flowchart TD
    N0["Git checkout"]
    N1["Dependency install"]
    N2["CRA build"]
    N3["Static build directory"]
    N4["Hosting"]
    N0 --> N1
    N1 --> N2
    N2 --> N3
    N3 --> N4
    style N0 fill:#2563eb,stroke:#94a3b8,color:#ffffff
    style N1 fill:#7c3aed,stroke:#94a3b8,color:#ffffff
    style N2 fill:#047857,stroke:#94a3b8,color:#ffffff
    style N3 fill:#b45309,stroke:#94a3b8,color:#ffffff
    style N4 fill:#be185d,stroke:#94a3b8,color:#ffffff
```

```bash
git clone https://github.com/Manu577228/My-Current-Portfolio.git
cd My-Current-Portfolio
npm ci
npm start
```

## 31. Deployment

The portfolio is linked to a Vercel URL. The manifest also includes a GitHub Pages-oriented deploy script. These are different deployment paths; do not run deployment commands merely to test a local build.

**Source reference:** [`package.json`](package.json).

## 32. Script reference

The manifest defines start, build, test, eject, predeploy and deploy. The deploy script invokes gh-pages, which is not declared in the inspected manifest. Confirm tooling before relying on it.

**Source reference:** [`package.json`](package.json).

| Command | Purpose |
|---|---|
| npm start | Development server |
| npm run build | Production build |
| npm test | Test runner |
| npm run eject | Irreversible CRA configuration exposure |
| npm run predeploy | Build and copy index.html to 404.html |
| npm run deploy | GitHub Pages publishing |

## 33. Error handling

Network, audio, PDF and storage failures should be handled as recoverable feature failures where possible. The contact source exposes sent and button feedback state. Exact error branches require further source review.

**Source reference:** [`src/pages/contact/index.jsx`](src/pages/contact/index.jsx).

## 34. Testing strategy

The manifest provides the CRA test command. No test suite execution was performed for this documentation. Recommended coverage includes route navigation, deck interactions, game scoring, contact failure, PDF fallback and recruiter filtering.

**Source reference:** [`package.json`](package.json).

## 35. Troubleshooting

Start with the first reproducible failure. Distinguish build errors, route refresh failures, missing assets, browser permission issues and remote API failures. Inspect the console and network panel without copying credentials into issue reports.

**Source reference:** [`package.json`](package.json).

## 36. Modification guide

Use central content for shared profile and project changes. Keep page-local data, media and styling aligned. Verify every affected route before shipping. Avoid changing archived snapshots instead of imported files.

**Source reference:** [`src/content_option.jsx`](src/content_option.jsx).

## 37. Engineering tradeoffs

A rich interactive portfolio can communicate personality and technical depth, but it increases asset weight, state complexity and accessibility obligations. Page-local modules improve feature locality while duplicated content can drift.

**Source reference:** [`src/app/routes.jsx`](src/app/routes.jsx).

## 38. Known limitations

No full runtime, accessibility, dependency security or deployment audit was conducted. The previous README predated the recruiter route. The support path constant exists but the inspected router does not define a dedicated support route.

**Source reference:** [`src/pages/home/panelsData.js`](src/pages/home/panelsData.js).

## 39. Roadmap

Proposed work: add regression tests, audit media weight, reconcile duplicate content, validate accessibility, review tracked configuration and document deployment rewrites. These are recommendations, not implemented features.

**Source reference:** [`src/app/routes.jsx`](src/app/routes.jsx).

## 40. Learning guide

Study the entry point, routing, shared content, one page, and then a complex feature such as StackRush or lip sync. Trace state ownership and side effects before modifying behavior.

**Source reference:** [`src/index.js`](src/index.js).

## 41. Interview guide

Explain why the portfolio is client-side, how route transitions work, how game state differs from HUD state, how audio analysis drives mouth poses and how remote integrations fail independently. Distinguish design intent from measured results.

**Source reference:** [`src/pages/portfolio/novaLipSync.jsx`](src/pages/portfolio/novaLipSync.jsx).

## 42. Author

Manu Bharadwaj is identified in the source headers as the designer and developer. The source links to GitHub, YouTube and the live portfolio. Professional claims in recruiter data are self-reported portfolio content.

**Source reference:** [`src/pages/recruiter/recruiterData.jsx`](src/pages/recruiter/recruiterData.jsx).

## 43. Contribution guide

Suggested workflow: create a branch, make focused changes, run tests and a production build, review affected routes, and submit changes for review. Do not include credentials or unrelated generated artifacts.

**Source reference:** [`package.json`](package.json).

## 44. License and attribution

Source headers state © 2026 Manu Bharadwaj, all rights reserved. This documentation does not grant a software license. Verify any separate license and third-party media permissions before redistribution.

**Source reference:** [`src/index.js`](src/index.js).

## 45. Final summary

The portfolio combines five routed experiences with shared content, interactive media, a project exploration game and recruiter-oriented evidence. Its engineering value is best communicated through accurate boundaries, explicit tradeoffs and reproducible verification.

**Source reference:** [`src/app/routes.jsx`](src/app/routes.jsx).

---

**Verification note:** Source excerpts inspected: package.json, entry point, router, App, five page implementations, StackRush, novaLipSync, PdfPages, recruiterData, panelsData and proofData. Remaining source, CSS, lockfile, binary assets, external project repositories and runtime behavior require further review. No application source files were changed as part of this documentation update.

---

[Explore my other engineering projects and algorithm repositories](https://github.com/Manu577228?tab=repositories)
