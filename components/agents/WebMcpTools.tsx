"use client";

import { useEffect } from "react";
import { technologies } from "@/data/landingContent";
import { CONTACT_EMAIL, SITE_URL } from "@/data/site";
import { buildHomeMarkdown } from "@/lib/homeMarkdown";

// WebMCP (https://webmachinelearning.github.io/webmcp/): exposes a few tools to
// agents running in the browser. Browsers without navigator.modelContext skip it.

type ToolResult = { content: Array<{ type: "text"; text: string }> };

type WebMcpTool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: { readOnlyHint?: boolean };
  execute: (input: Record<string, unknown>) => Promise<ToolResult> | ToolResult;
};

type ModelContext = {
  registerTool: (tool: WebMcpTool) => unknown;
  unregisterTool?: (name: string) => void;
};

const pages = {
  home: "/",
  onboarding: "/onboarding/",
  login: "/login/",
  privacy: "/privacy/",
  terms: "/terms/",
} as const;

type PageKey = keyof typeof pages;

function text(value: string): ToolResult {
  return { content: [{ type: "text", text: value }] };
}

const tools: WebMcpTool[] = [
  {
    name: "get_dotti_overview",
    description:
      "Returns the dotti.work home page as Markdown: what the product does, how it works, supported technologies, benefits, and contact links.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    execute: () => text(buildHomeMarkdown()),
  },
  {
    name: "list_supported_technologies",
    description:
      "Lists the technologies dotti.work can match open source repositories against.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    execute: () => text(JSON.stringify({ technologies })),
  },
  {
    name: "get_contact_info",
    description: "Returns how to contact dotti.work.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    execute: () => text(JSON.stringify({ email: CONTACT_EMAIL, website: SITE_URL })),
  },
  {
    name: "open_dotti_page",
    description:
      "Navigates this tab to a dotti.work page: onboarding starts the recommendation flow, login signs in with GitHub, privacy and terms open the legal pages.",
    inputSchema: {
      type: "object",
      properties: {
        page: { type: "string", enum: Object.keys(pages) },
      },
      required: ["page"],
    },
    execute: (input) => {
      const page = input.page as PageKey;

      if (typeof page !== "string" || !Object.prototype.hasOwnProperty.call(pages, page)) {
        return text(`Unknown page. Use one of: ${Object.keys(pages).join(", ")}.`);
      }

      window.location.assign(pages[page]);
      return text(`Opening ${pages[page]}.`);
    },
  },
];

export function WebMcpTools() {
  useEffect(() => {
    const modelContext = (navigator as Navigator & { modelContext?: ModelContext })
      .modelContext;

    if (typeof modelContext?.registerTool !== "function") {
      return;
    }

    const cleanups: Array<() => void> = [];

    for (const tool of tools) {
      try {
        const registration = modelContext.registerTool(tool) as
          | { unregister?: () => void }
          | undefined;

        cleanups.push(() => {
          if (typeof registration?.unregister === "function") {
            registration.unregister();
          } else {
            modelContext.unregisterTool?.(tool.name);
          }
        });
      } catch {
        // Already registered or rejected by the browser: nothing to undo.
      }
    }

    return () => {
      for (const cleanup of cleanups) {
        try {
          cleanup();
        } catch {
          // The browser may have dropped the tool already.
        }
      }
    };
  }, []);

  return null;
}
