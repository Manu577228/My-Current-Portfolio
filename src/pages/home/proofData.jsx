// src/pages/home/proofData.js
// Everything the "Receipts" scoreboard shows. Edit a value, label, sub line,
// link or icon and the flip-board follows.
//   href = external link, to = page inside the site, neither = plain card.
//   hot: true paints that card's tiles mustard.
//   icon = one of: trophy, code, function, tree, stack, youtube

// Your LeetCode profile. Change it here and both LeetCode cards follow.
export const LEETCODE_URL = "https://leetcode.com/u/mbbn/";

export const PROOF = [
  {
    value: "#41",
    label: "Global rank",
    sub: "Personal best on LeetCode",
    icon: "trophy",
    hot: true,
    href: LEETCODE_URL,
  },
  {
    value: "800+",
    label: "Problems solved",
    sub: "On LeetCode, in Java",
    icon: "code",
    href: LEETCODE_URL,
  },
  {
    value: "150",
    label: "Algorithms",
    sub: "Open source, on YouTube",
    icon: "function",
    href: "https://github.com/Manu577228/CP-Core-Algorithms-150",
  },
  {
    value: "50",
    label: "LLD problems",
    sub: "Java and Python",
    icon: "tree",
    href: "https://github.com/Manu577228/50-LLD-Problems-Solved",
  },
  {
    value: "12",
    label: "Full-stack builds",
    sub: "The best 12 are on the portfolio",
    icon: "stack",
    to: "/portfolio",
  },
  {
    value: "3.3K",
    label: "Subscribers",
    sub: "Around 2K videos",
    icon: "youtube",
    href: "https://www.youtube.com/@code-with-Bharadwaj",
  },
];
