// Public facts about the site, shared by metadata, JSON-LD, the Markdown
// home page and the WebMCP tools. Keep them in sync with public/llms.txt.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_DOTTI_SITE_URL ?? "https://dottiwork.com"
).replace(/\/+$/, "");

export const SITE_NAME = "dotti.work";

export const SITE_TITLE = "dotti.work - Open source project matching";

export const SITE_DESCRIPTION =
  "Discover open source repositories matched to your stack, seniority, and contribution goals.";

export const CONTACT_EMAIL = "privacidade@dottiwork.com";

export const SOURCE_REPOSITORY_URL =
  "https://github.com/leomullerluiz/dotti_work_frontend";

// Official profiles of dotti.work, used as schema.org `sameAs`.
export const SAME_AS: readonly string[] = [SOURCE_REPOSITORY_URL];

export function absoluteUrl(path: string) {
  return new URL(path, `${SITE_URL}/`).toString();
}
