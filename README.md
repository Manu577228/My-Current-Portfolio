<div align="center"><img src="https://capsule-render.vercel.app/api?type=waving&height=260&color=0:0b1220,45:116466,100:2bc4a8&text=MANU%20BHARADWAJ&fontColor=ffffff&fontSize=48&fontAlignY=39&desc=SOFTWARE%20ENGINEER%20%20%E2%80%A2%20%20CREATIVE%20DEVELOPER&descAlignY=59&descSize=15&animation=fadeIn" width="100%" alt="Manu Bharadwaj — Software Engineer" />Not just a portfolio. A little world built with code.
A playful, interactive home for my work, ideas, experiments, and the engineering behind them.





EXPLORE THE CODE  ·  VIEW PROJECTS  ·  LET'S CONNECT
</div>✦ The idea
Most portfolios ask you to scroll. This one asks you to explore.

I wanted a personal website that feels less like a résumé on a webpage and more like an interactive experience: expressive typography, tactile interfaces, little surprises, and a character who actually has something to say.

So I built one.

It is equal parts software engineering, creative frontend development, and personality — with a serious collection of full-stack projects behind the playful presentation.
Build systems that work. Design experiences people remember.

◈ Inside the experience
<table>
<tr>
<td width="50%" valign="top">🏠 01 / Home
An editorial-style landing experience with animated typography, a pointer-responsive portrait, a visitor-local clock, and interactive entry points.

Little details: Nova's introduction, a portrait puzzle, a proof board, and dedicated support / hiring panels.
</td>
<td width="50%" valign="top">✨ 02 / About
A story-driven introduction with reactive headline lettering, scroll-based reveals, a career timeline, and an interactive skills presentation.

The goal: make the person behind the code as interesting to explore as the projects.
</td>
</tr>
<tr>
<td width="50%" valign="top">🃏 03 / Projects
A tactile project-card reel with flip interactions, stack breakdowns, project links, and a playful tech-sorting arcade game called Stack Rush.

Built to explore: not just what each project does, but what makes it work.
</td>
<td width="50%" valign="top">💌 04 / Contact
An expressive contact experience with message categories, animated signal visuals, and an EmailJS-powered form.

A little extra: Nova accompanies the experience instead of leaving visitors with an ordinary form.
</td>
</tr>
</table>◉ Meet Nova
<div align="center"><img src="public/images/nova-face.png" width="170" alt="Nova, the portfolio's interactive assistant" />Your slightly opinionated guide through the portfolio.
</div>
Nova is a recurring interactive character woven into the site — from the first introduction to the projects and contact experiences.

On the Projects page, Nova can offer contextual commentary about the current card. Her presentation includes voice playback, synchronized captions, a canvas-rendered face, and lip animation.

Under the hood, the voice system is designed to degrade gracefully: prerecorded project audio when available, browser speech synthesis as a fallback, and readable captions even without audio.
<details>
<summary><b>🔬 A peek behind Nova's lip-sync engine</b></summary>
<br />
The Projects experience includes a dedicated lip-sync module with audio analysis, phoneme-inspired mouth poses, and text-based timing. Nova's portrait is rendered on a canvas, with mouth movement and expression driven by playback state.

Relevant files:
src/pages/portfolio/
├── Novadeck.jsx       # Nova's dialogue and playback experience
├── Novadeck.css       # Nova's visual presentation
├── NovaFaceImage.jsx  # Canvas portrait and mouth rendering
└── novaLipSync.js     # Audio analysis and lip-sync logic
</details>⌘ Projects with substance
The portfolio showcases 12 projects across full-stack development, APIs, authentication, real-time collaboration, data-driven apps, and commerce.
Project	What it explores	Stack
URL Shortener Service	Short links and backend redirects	React · Spring Boot · MySQL
Inshorts Clone	News platform and REST APIs	MERN
Google Docs Clone	Real-time collaborative editing	MERN · Socket.IO
Expense Splitter	Shared expense management	React · Django · SQLite
Mr Authy	JWT authentication and OTP recovery	React · Spring Boot · MySQL
Bharadwaj AI Chatbot	Conversational application	React · Django · SQLite
Cricket Info	Cricket information platform	Angular · Spring Boot · MySQL
Student Details App	Full-stack CRUD	React · Spring Boot · MySQL
Recipe Management	Recipe content management	MERN
Next.js CRUD Notes	Notes and data persistence	Next.js · MongoDB
MEAN Task Management	Task workflows	MEAN
E-Shop	E-commerce experience	React · Sanity · Stripe


The twist: Stack Rush turns the familiar frontend / backend / database architecture into a little sorting game. Learn the stack while playing with it.

⚡ What powers the portfolio?
<div align="center"><img src="https://skillicons.dev/icons?i=react,js,css,html,bootstrap,git,github,nodejs&theme=dark" alt="React, JavaScript, CSS, HTML, Bootstrap, Git, GitHub and Node.js" /></div>Layer	Technology
UI	React 18, React Bootstrap, custom CSS
Navigation	React Router, React Transition Group
Interaction	React hooks, Canvas 2D, Web Audio API, browser speech synthesis
Visual details	React Icons, Typewriter Effect, Lottie
Contact	EmailJS
Document features	PDF.js
Metadata	React Helmet Async
Build	Create React App / React Scripts


🚀 Run it locally
Prerequisites: Node.js (the repository specifies Node 24.x) and npm or Yarn.
# 1. Clone the repository
git clone https://github.com/Manu577228/My-Current-Portfolio.git

# 2. Enter the project
cd My-Current-Portfolio

# 3. Install dependencies
npm install

# 4. Start the development server
npm start
The development server typically opens at http://localhost:3000.

For a production build:
npm run build
Some experiences rely on assets in public/ and browser capabilities such as audio, speech, and canvas. Audio playback may require a user interaction first.

🗂️ A map of the code
src/
├── app/                 # Routes and app-level composition
├── components/          # Shared UI pieces
├── pages/
│   ├── home/            # Landing page, Nova, panels, puzzle, proof board
│   ├── about/           # Story, skills, and timeline
│   ├── portfolio/       # Project reel, NovaDeck, Stack Rush
│   └── contact/         # Contact form and signal experience
└── content_option.js    # Portfolio text, project data, and links

public/
├── audio/               # Voice clips
├── images/              # Visual assets
└── project-images/      # Project previews
Want to customize the content? Start with [`src/content_option.js`](src/content_option.js) for introductions, projects, skills, social links, and contact configuration.
🧠 The philosophy
01  Make it useful.
02  Make it intuitive.
03  Make it feel alive.
04  Sweat the details.
05  Never forget the engineering underneath.
This portfolio is an ongoing creative engineering project. The interface is playful, but the thinking behind it is deliberate: reusable components, accessible interaction patterns, reduced-motion considerations, graceful fallbacks, and clear separation of presentation from data.
🤝 Say hello
Building something interesting? Have an engineering challenge, collaboration idea, or just a good question?
<div align="center">



Made with curiosity, caffeine-free enthusiasm, and an unreasonable number of CSS details.

If you enjoyed exploring the project, consider leaving a ⭐.
<img src="https://capsule-render.vercel.app/api?type=waving&height=115&section=footer&color=0:2bc4a8,100:0b1220" width="100%" alt="Decorative footer" /></div>
<sub>Attribution: This portfolio evolved from a starter template credited in the original repository to Duerme. The current experience includes substantial custom development and design.</sub>