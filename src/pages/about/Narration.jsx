/*
 *  ╔══════════════════════════════════════════════════════════════════╗
 *  ║                                                                  ║
 *  ║   ███╗   ███╗ █████╗ ███╗   ██╗██╗   ██╗                         ║
 *  ║   ████╗ ████║██╔══██╗████╗  ██║██║   ██║                         ║
 *  ║   ██╔████╔██║███████║██╔██╗ ██║██║   ██║                         ║
 *  ║   ██║╚██╔╝██║██╔══██║██║╚██╗██║██║   ██║                         ║
 *  ║   ██║ ╚═╝ ██║██║  ██║██║ ╚████║╚██████╔╝                         ║
 *  ║   ╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝                          ║
 *  ║                                                                  ║
 *  ║                    PERSONAL PORTFOLIO                            ║
 *  ║                    Designed & Developed                          ║
 *  ║                                                                  ║
 *  ╠══════════════════════════════════════════════════════════════════╣
 *  ║                                                                  ║
 *  ║  AUTHOR    : Manu Bharadwaj                                      ║
 *  ║  GITHUB    : https://github.com/Manu577228                       ║
 *  ║  YOUTUBE   : https://www.youtube.com/@code-with-Bharadwaj        ║
 *  ║  PORTFOLIO : https://manu-bharadwaj-portfolio.vercel.app/        ║
 *  ║                                                                  ║
 *  ║  © 2026 Manu Bharadwaj. All rights reserved.                     ║
 *  ║                                                                  ║
 *  ╚══════════════════════════════════════════════════════════════════╝
 */

import { dataabout, worktimeline, skills } from "../../content_option";

const NAME = "Manu";

const joinList = (arr) =>
  arr.length < 2
    ? arr.join("")
    : `${arr.slice(0, -1).join(", ")} and ${arr[arr.length - 1]}`;

const story = (dataabout.aboutme || "").replace(/\s*\n\s*/g, " ").trim();

const workParts = worktimeline.map(
  (w) =>
    `${w.jobtitle}${w.where ? `, at ${w.where}` : ""}${
      w.date ? `, ${w.date}` : ""
    }.`,
);
const work = "Here is where he has worked. " + workParts.join(" ");

const skillParts = skills.map((s) => String(s.name));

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
    words: true,
    pad: 0,
    text: story,
  },
  {
    id: "work",
    label: "Work",
    file: "/audio/about/03-work.mp3",
    scroll: ".wk-list",
    spot: ".wk-row",
    follow: true,
    lead: "Here is where he has worked. ".length,
    pad: 9,
    parts: workParts,
    text: work,
  },
  {
    id: "skills",
    label: "Skills",
    file: "/audio/about/04-skills.mp3",
    scroll: ".orb-field",
    spot: ".orb-tag",
    follow: true,
    exact: true,
    lead: "And here is his toolkit: ".length,
    pad: 2,
    parts: skillParts,
    tail: "Go on, push the pebbles around. They always find their way back."
      .length,
    text: toolkit,
  },
  {
    id: "outro",
    label: "Say hi",
    file: "/audio/about/05-outro.mp3",
    scroll: ".hello",
    spot: ".hello",
    text:
      "That is the tour. If something here sparked an idea, head to the contact page and say hello. " +
      `${NAME} would love to hear from you. Thank you for listening.`,
  },
];
