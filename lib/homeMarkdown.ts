import {
  benefits,
  landingHero,
  landingSections,
  matchSignals,
  steps,
  technologies,
} from "@/data/landingContent";
import {
  CONTACT_EMAIL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SOURCE_REPOSITORY_URL,
  absoluteUrl,
} from "@/data/site";

// Markdown version of the home page, served at /index.md and returned by the
// WebMCP overview tool.
export function buildHomeMarkdown() {
  const lines = [
    `# ${landingHero.title}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    landingHero.description,
    "",
    `- [Find projects for me](${absoluteUrl("/onboarding/")}): start onboarding.`,
    `- [Log in](${absoluteUrl("/login/")}): sign in with GitHub.`,
    "",
    "## Match signals",
    "",
    ...matchSignals.map(
      (signal) => `- **${signal.title}**: ${signal.description} (${signal.tags.join(", ")})`,
    ),
    "",
    `## ${landingSections.howItWorks.title}`,
    "",
    landingSections.howItWorks.description,
    "",
    ...steps.map(([title, description], index) => `${index + 1}. **${title}**: ${description}`),
    "",
    `## ${landingSections.technologies.title}`,
    "",
    landingSections.technologies.description,
    "",
    technologies.join(", "),
    "",
    `## ${landingSections.benefits.title}`,
    "",
    landingSections.benefits.description,
    "",
    ...benefits.map((benefit) => `- ${benefit}`),
    "",
    `## ${landingSections.callToAction.title}`,
    "",
    `${landingSections.callToAction.description} [Start onboarding](${absoluteUrl("/onboarding/")}).`,
    "",
    "## About and contact",
    "",
    `- Website: [${SITE_NAME}](${absoluteUrl("/")})`,
    `- Contact: [${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL})`,
    `- [Privacy Policy](${absoluteUrl("/privacy/")})`,
    `- [Terms of Use](${absoluteUrl("/terms/")})`,
    `- [Source code](${SOURCE_REPOSITORY_URL})`,
    `- [llms.txt](${absoluteUrl("/llms.txt")})`,
    "",
  ];

  return lines.join("\n");
}
