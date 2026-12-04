"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { useAuth } from "@/hooks/useAuth";
import { LandingPage } from "./LandingPage";

// The landing page is always rendered, so the static HTML of / carries the
// real content (h1, sections, footer links) for crawlers and agents. While the
// session is checked, or a signed-in user is redirected, an overlay covers it.
export function HomeLandingPage() {
  const router = useRouter();
  const { status } = useAuth();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/matches");
    }
  }, [router, status]);

  const showSessionOverlay = status !== "unauthenticated" && status !== "error";

  return (
    <>
      <LandingPage />
      {showSessionOverlay ? (
        <div
          id="home-session-overlay"
          role="status"
          aria-live="polite"
          className="fixed inset-0 z-50 flex items-center justify-center bg-app px-4 py-8 text-zinc-950 dark:text-white"
        >
          <noscript>
            <style>{"#home-session-overlay{display:none}"}</style>
          </noscript>
          <section className="w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-6 text-center shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
            <div className="mb-6 flex justify-center">
              <Logo />
            </div>
            <Loader2 className="mx-auto animate-spin text-coral-500" size={28} />
            <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
              Checking your session...
            </p>
          </section>
        </div>
      ) : null}
    </>
  );
}
