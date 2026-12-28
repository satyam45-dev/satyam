/* Merged pull requests to other people's projects, newest first. Add one line per merged PR. */
export type Contribution = { repo: string; stars: string; pr: number; title: string; merged: string; url: string };

export const contributions: Contribution[] = [
  { repo: "gofiber/fiber", stars: "41k", pr: 5136, title: "Stopped the HTTP client from reporting a default Content-Type for responses that sent none", merged: "Dec 2026", url: "https://github.com/gofiber/fiber/pull/5136" },
  { repo: "amir20/dozzle", stars: "15k", pr: 5948, title: "Made the cloud log tool return the newest 100 lines instead of the oldest", merged: "Dec 2026", url: "https://github.com/amir20/dozzle/pull/5948" },
  { repo: "amir20/dozzle", stars: "15k", pr: 5940, title: "Read zap's dpanic log level as fatal instead of an unknown level", merged: "Dec 2026", url: "https://github.com/amir20/dozzle/pull/5940" },
  { repo: "miniflux/v2", stars: "10k", pr: 4816, title: "Trimmed RSS channel image URLs and skipped empty ones", merged: "Dec 2026", url: "https://github.com/miniflux/v2/pull/4816" },
  { repo: "miniflux/v2", stars: "10k", pr: 4814, title: "Removed Readwise's __readwiseLocation tracking parameter from article links", merged: "Dec 2026", url: "https://github.com/miniflux/v2/pull/4814" },
  { repo: "amir20/dozzle", stars: "15k", pr: 5937, title: "Showed \"1 hour ago\" instead of \"60 minutes ago\" when relative time rounds up", merged: "Dec 2026", url: "https://github.com/amir20/dozzle/pull/5937" },
  { repo: "FreshRSS/FreshRSS", stars: "17k", pr: 9912, title: "Fixed statistics hours and days when the database time zone is not UTC", merged: "Dec 2026", url: "https://github.com/FreshRSS/FreshRSS/pull/9912" },
  { repo: "FreshRSS/FreshRSS", stars: "17k", pr: 9911, title: "Decoded enclosure URLs in the Google Reader API", merged: "Dec 2026", url: "https://github.com/FreshRSS/FreshRSS/pull/9911" },
  { repo: "FreshRSS/FreshRSS", stars: "17k", pr: 9913, title: "Made the Fever API report the most recent feed refresh time", merged: "Dec 2026", url: "https://github.com/FreshRSS/FreshRSS/pull/9913" },
  { repo: "gofiber/fiber", stars: "41k", pr: 5126, title: "Kept redirect captures as one value in a target's query string", merged: "Dec 2026", url: "https://github.com/gofiber/fiber/pull/5126" },
  { repo: "gofiber/fiber", stars: "41k", pr: 5128, title: "Stopped already-started services when another service fails to start", merged: "Dec 2026", url: "https://github.com/gofiber/fiber/pull/5128" },
  { repo: "gofiber/fiber", stars: "41k", pr: 5127, title: "Fixed routing for mixed-case custom HTTP methods", merged: "Dec 2026", url: "https://github.com/gofiber/fiber/pull/5127" },
  { repo: "gofiber/fiber", stars: "41k", pr: 5129, title: "Returned 401 instead of 400 in basicauth for schemes that only start with \"Basic\"", merged: "Dec 2026", url: "https://github.com/gofiber/fiber/pull/5129" },
  { repo: "MHSanaei/3x-ui", stars: "52k", pr: 7721, title: "Refused a panel listen IP the server does not own, which used to take the panel and Xray down", merged: "Dec 2026", url: "https://github.com/MHSanaei/3x-ui/pull/7721" },
  { repo: "MHSanaei/3x-ui", stars: "52k", pr: 7729, title: "Refused subscription paths the subscription server cannot route, which crashed it at startup", merged: "Dec 2026", url: "https://github.com/MHSanaei/3x-ui/pull/7729" },
  { repo: "MHSanaei/3x-ui", stars: "52k", pr: 7728, title: "Refused a CLI panel port outside 1-65535", merged: "Dec 2026", url: "https://github.com/MHSanaei/3x-ui/pull/7728" },
  { repo: "MHSanaei/3x-ui", stars: "52k", pr: 7703, title: "Fixed VLESS clients added to a running Xray losing the inbound's Vision padding seed until a restart", merged: "Dec 2026", url: "https://github.com/MHSanaei/3x-ui/pull/7703" },
  { repo: "MHSanaei/3x-ui", stars: "52k", pr: 7672, title: "Dropped two unused database indexes that blocked fast in-place updates on Postgres", merged: "Dec 2026", url: "https://github.com/MHSanaei/3x-ui/pull/7672" },
  { repo: "MHSanaei/3x-ui", stars: "52k", pr: 7673, title: "Removed a Sing-box import button that handed sing-box a profile it cannot read", merged: "Dec 2026", url: "https://github.com/MHSanaei/3x-ui/pull/7673" },
  { repo: "FlowiseAI/Flowise", stars: "56k", pr: 4729, title: "Made disabled tags readable in dark mode", merged: "Jun 2025", url: "https://github.com/FlowiseAI/Flowise/pull/4729" },
];

export const ossSection = { title: "Open source", intro: "Fixes I got merged into other people's projects." };
