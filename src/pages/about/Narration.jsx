// src/pages/about/narration.js
// The script Nova speaks. Chapters 2, 3 and 4 are built from your own
// content_option data, so the voice never drifts out of date.
//
// Audio files (optional, recommended): put MP3s in  public/audio/about/
// using the file names below. If a file is missing, the page falls back to
// the browser's built-in en-IN voice, so it always works.
//
// Open the About page with  ?narration=script  to see and copy the exact
// text for every file.

import { dataabout, worktimeline, skills } from "../../content_option";

const NAME = "Manu";

const joinList = (arr) =>
  arr.length < 2
    ? arr.join("")
    : `${arr.slice(0, -1).join(", ")} and ${arr[arr.length - 1]}`;

const story = (dataabout.aboutme || "").replace(/\s*\n\s*/g, " ").trim();

const work =
  "Here is where he has worked. " +
  worktimeline
    .map(
      (w) =>
        `${w.jobtitle}${w.where ? `, at ${w.where}` : ""}${
          w.date ? `, ${w.date}` : ""
        }.`
    )
    .join(" ");

const toolkit =
  `And here is his toolkit: ${joinList(skills.map((s) => s.name))}. ` +
  "Go on, push the pebbles around. They always find their way back.";

export const chapters = [
  {
    id: "intro",
    label: "Hello",
    file: "/audio/about/01-intro.mp3",
    scroll: ".hero-title",
    text:
      `Namaste, and welcome. I am Nova, ${NAME}'s assistant. ` +
      "Let me walk you through his story, his work, and the tools he loves. " +
      "Sit back, or scroll along. I will light up each part as I speak.",
  },
  {
    id: "story",
    label: "Story",
    file: "/audio/about/02-story.mp3",
    scroll: ".say-list",
    spot: ".say",
    follow: true,
    words: true, // light the sentence word by word, in step with her voice
    pad: 0,      // a sentence on the page is exactly what she reads
    text: story,
  },
  {
    id: "work",
    label: "Work",
    file: "/audio/about/03-work.mp3",
    scroll: ".timeline",
    spot: ".tl-row",
    follow: true,
    lead: "Here is where he has worked. ".length, // spoken before the first role
    pad: 9,                                       // ", at " + ", " + ". " around each role
    text: work,
  },
  {
    id: "skills",
    label: "Skills",
    file: "/audio/about/04-skills.mp3",
    scroll: ".orb-field",
    spot: ".orb-tag",
    lead: "And here is his toolkit: ".length,
    pad: 2, // ", " between skills
    tail: "Go on, push the pebbles around. They always find their way back.".length,
    text: toolkit,
  },
  {
    id: "outro",
    label: "Say hi",
    file: "/audio/about/05-outro.mp3",
    scroll: ".hello",
    spot: ".hello", // the "Get in touch" card lights up while she says goodbye
    text:
      "That is the tour. If something here sparked an idea, head to the contact page and say hello. " +
      `${NAME} would love to hear from you. Thank you for listening.`,
  },
];