// All the text on the site lives here. Edit this file to update the site —
// no need to touch the page layout.
// Items marked TODO are placeholders: replace them before you publish.

export const person = {
  name: "Zvika",
  fullName: "Zvika Rettig",
  role: "Release & Technical Project Manager",
  location: "Herzliya, Israel",
  email: "zpc107@gmail.com",
  linkedin: "https://www.linkedin.com/in/zvika-rettig/",
  github: "https://github.com/zpc107-ops",
  cvUrl: "/cv.pdf",
};

// Search and AI-search text. The description is what Google shows under
// your name in results; keep it around 150–160 characters.
export const seo = {
  description:
    "Release & Technical Project Manager in Herzliya, Israel. 4 years running enterprise SaaS implementations and releases for clients in the US and Europe.",
  personSummary: `${person.fullName} is a release and technical project manager based in ${person.location}.`,
  knowsAbout: [
    "Technical project management",
    "Release management",
    "Software development lifecycle (SDLC)",
    "CI/CD release gates",
    "Agile and Jira",
    "Enterprise SaaS implementation",
    "Stakeholder management",
    "Change management",
    "Microsoft Azure",
  ],
};

export const hero = {
  headline: "I look for the organizational reason before the technical one.",
  intro:
    "Four years running implementation projects and releases at a B2B SaaS company, for enterprise and government clients in the US, the UK, Italy and Estonia. A background in philosophy, economics and political science taught me that most missed deadlines start in how people work together, so that's where I look first.",
};

// The worked example in the hero. Keep it to one real story.
export const diagnosis = {
  symptom: "Project timelines kept slipping",
  assumed: "The features were technically harder than estimated",
  actual: "Two managers weren't working together, so dependencies sat unowned between their teams",
  action:
    "Talked to each side to understand the resistance, adjusted the process to fit how they actually worked, and escalated to senior management where that wasn't enough.",
};

export const experience = [
  {
    title: "Release Manager",
    org: "KMS Lighthouse",
    period: "2025 – 2026",
    points: [
      "Owned release gates across the SDLC, coordinating CI/CD go/no-go decisions with DevOps and QA.",
      "Kept product, R&D and customer-facing teams aligned on what was shipping and when.",
    ],
  },
  {
    title: "Project Manager, Implementation",
    org: "KMS Lighthouse",
    period: "2022 – 2025",
    points: [
      "Ran enterprise and government implementations end to end, in English, for clients in the US, the UK, Italy and Estonia.",
      "Led functional specification sessions with clients (screens, functions and content per user type) and turned approved requirements into Jira work for R&D.",
      "Worked directly with clients' CISOs on configuration and code changes to meet their security requirements.",
      "Prepared the demo and system specification for a public tender.",
    ],
  },
  {
    title: "Team Manager",
    org: "Beit Eckstein",
    period: "Before 2022", // TODO: exact years
    points: ["Managed a team of six direct reports."],
  },
];

export const projects = [
  {
    name: "AI job scanner",
    summary:
      "An automated pipeline that scrapes LinkedIn every weekday, scores each job against my CV with the Claude API, and emails a ranked digest. Extended to serve a second user.",
    stack: ["n8n", "Apify", "Claude API", "Gmail"],
    link: "https://github.com/zpc107-ops/ai-job-scanner",
    linkLabel: "View the code on GitHub",
  },
  {
    name: "TPM home assignment: logistics SaaS",
    summary:
      "A delivery plan for a logistics SaaS product: a Jira structure, a change request process, a Gantt chart and a presentation for stakeholders.",
    stack: ["Jira", "Change management", "Planning"],
    link: "",
    linkLabel: "Available on request",
  },
  {
    name: "This site",
    summary: "Built with Astro and deployed on Vercel.",
    stack: ["Astro", "Vercel"],
    link: "",
    linkLabel: "",
  },
];

export const principles = [
  {
    title: "Understand the resistance first",
    text: "When a process isn't being followed, I start by asking why. Usually it doesn't fit how the team actually works, and changing it is cheaper than enforcing it.",
  },
  {
    title: "Escalate when it's needed, not as a threat",
    text: "If adapting the process doesn't work, I take it to the person who has the authority to decide, with the facts laid out.",
  },
  {
    title: "Own the whole delivery",
    text: "From the client's specification to the release gate, someone has to hold the full picture. That's the part of the job I like most.",
  },
];

export const education = [
  { title: "MA in Government", org: "Reichman University" },
  { title: "BA in Philosophy, Economics & Political Science", org: "Hebrew University of Jerusalem" },
  { title: "Technical Project Management (60 hours)", org: "Hebrew University of Jerusalem" },
  { title: "Microsoft Azure Fundamentals (AZ-900)", org: "Microsoft" },
  { title: "AI For Everyone", org: "DeepLearning.AI" },
];
