module.exports = {
  domains: [
    { name: "desktop research assistant", type: "tool" },
    { name: "micro-trading dashboard", type: "trading" },
    { name: "package-aware learning bot", type: "bot" },
    { name: "community science dashboard", type: "science" },
    { name: "low-code deployment kit", type: "tool" },
    { name: "AI journaling sidekick", type: "AI" },
    { name: "scripted backtesting lab", type: "trading" },
    { name: "tutorial remix studio", type: "tutorial" },
    { name: "studio-grade experiment log", type: "science" },
    { name: "automation proxy broker", type: "bot" }
  ],
  stacks: [
    "a Rust + Tauri shell with a small HTTP shim",
    "a Python FastAPI service orchestrated with Docker",
    "a simple Vue 3 frontend served from Cloudflare Pages",
    "a React Native companion that talks to a Flask backend",
    "a serverless stack on Vercel calling out to GPT-4 via API",
    "a CLI-driven Rust binary with a SQLite guardrail",
    "a Go cron service with a Slack notifier",
    "a Next.js app that reads CSVs from Google Drive",
    "a Sveltekit dashboard layered over a Postgres schema",
    "a Unity scene that feeds data to a Node.js mock server"
  ],
  twists: [
    "keeps a diary of every task and why it felt hard",
    "pairs every idea with a single measurable risk",
    "starts from the smallest possible MVP and grows outward",
    "spells out an onboarding plan for the first thirteen days",
    "includes a ritualized reflection prompt for each release",
    "includes an audible cue when a new idea lands",
    "logs user wins in plain Markdown so the history stays manual",
    "generates a micro-essay about failure modes on purpose",
    "suggests a playful beta name that feels handmade",
    "schedules a weekly habit check-in with a simple CLI"
  ],
  leanings: [
    "web2",
    "web3"
  ],
  prompts: [
    "Draft the first README section and a title that sounds honest.",
    "Write down the first three follow-up tasks you can commit to this weekend.",
    "Sketch a one-minute video script describing the user story.",
    "Mock a welcome email that introduces what this side project delivers.",
    "List the obstacles that may force you to stop working on this idea.",
    "Note the small automation that would make testing this easier.",
    "Document what success looks like one sprint from now.",
    "Jot down the time you'd celebrate the first working prototype.",
    "Describe how the next commit will prove progress exists.",
    "Capture a headline for the blog post you might never publish."
  ]
};
