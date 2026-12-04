// Copy of the public landing page. The HTML page (components/landing) and its
// Markdown twin (app/index.md) both read from here so they cannot drift apart.

export const landingHero = {
  eyebrow: "Open source matching for developers",
  title: "Find open source projects that match your skills.",
  description:
    "dotti.work recommends open source repositories based on your stack, seniority, contribution goals, project health, and beginner-friendly signals.",
};

export const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "PHP",
  "Laravel",
  "Python",
  "Java",
  "Vue",
  "Angular",
  "WordPress",
  "Docker",
  "GitHub Actions",
  "TailwindCSS",
];

export const benefits = [
  "Personalized recommendations",
  "Open issues ready to contribute",
  "Repository health score",
  "Beginner-friendly projects",
  "Save and track your contributions",
];

export const steps: ReadonlyArray<readonly [title: string, description: string]> = [
  ["Tell us your stack", "Choose languages, frameworks, libraries, and tools."],
  ["Choose your experience level", "Tune recommendations for Junior, Mid-Level, or Senior work."],
  ["Discover matching projects", "See repositories ranked by compatibility and health."],
  ["Start contributing", "Save, research, and track your contribution flow."],
];

export const matchSignals = [
  {
    title: "Profile fit",
    description: "Ranks repositories against stack, seniority, goals, and preferred contribution style.",
    tags: ["Stack", "Seniority", "Goals"],
  },
  {
    title: "Issue readiness",
    description: "Highlights beginner-friendly labels, contribution type, difficulty, and issue freshness.",
    tags: ["Labels", "Difficulty", "Freshness"],
  },
  {
    title: "Repository health",
    description: "Surfaces activity, docs, license, tests, and maintainer signals from the API.",
    tags: ["Activity", "Docs", "License"],
  },
];

export const landingSections = {
  howItWorks: {
    title: "How it works",
    description: "A short path from profile setup to actionable contribution targets.",
  },
  technologies: {
    title: "Supported technologies",
    description: "The technology catalog powers profile setup, preferences, and repository matching.",
  },
  benefits: {
    title: "Designed for contributor momentum",
    description:
      "dotti.work focuses on practical signals: issue labels, health checklist, match reasons, and contribution status.",
  },
  callToAction: {
    title: "Ready to find your next open source contribution?",
    description:
      "Complete onboarding and get a ranked list of projects backed by the dotti.work API.",
  },
};
