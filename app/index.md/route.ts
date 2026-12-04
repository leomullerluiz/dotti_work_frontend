import { buildHomeMarkdown } from "@/lib/homeMarkdown";

// Static Markdown twin of the home page (`out/index.md` after `next build`).
// public/.htaccess serves it for `/` when the request asks for text/markdown.
export const dynamic = "force-static";

export function GET() {
  return new Response(buildHomeMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
