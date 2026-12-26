import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import photo from "@/assets/our-chaos.jpg.asset.json";
import { Hud } from "@/components/anniversary/Chrome";
import { ANNIVERSARY_MESSAGE } from "@/components/anniversary/content";
import { Pibble } from "@/components/anniversary/Pibble";
import { LetterCard } from "@/components/anniversary/Sections";

const TITLE = "My Letter to You | One Year Ani";
const DESCRIPTION = "A little something from me to you, one year in.";

export const Route = createFileRoute("/letter")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LetterPage,
});

function LetterPage() {
  const full = ANNIVERSARY_MESSAGE.length;
  // Starts fully written so the letter is readable without scripts, then types itself out.
  const [shown, setShown] = useState(full);
  const typing = shown < full;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShown(0);
    const timer = window.setInterval(() => {
      setShown((n) => {
        if (n + 1 >= full) window.clearInterval(timer);
        return Math.min(full, n + 1);
      });
    }, 38);
    return () => window.clearInterval(timer);
  }, [full]);

  return (
    <div className="min-h-screen overflow-x-clip bg-bubblegum">
      <Hud />
      <main className="halftone relative px-5 pt-10 pb-28">
        <div className="mx-auto max-w-6xl">
          <Link
            to="/"
            className="brutal-sm press font-display inline-block rounded-full bg-zap px-6 py-3 text-lg text-ink uppercase"
          >
            ← back to our page
          </Link>

          <div className="mt-10 grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <span className="brutal-sm font-pixel inline-block -rotate-2 rounded-full bg-cream px-4 py-1.5 text-xs text-ink uppercase">
                a little something from me to you
              </span>
              <h1 className="chunky mt-6 text-7xl leading-[0.88] text-cream uppercase sm:text-8xl">
                my letter
                <br />
                <span className="inline-block -rotate-3 text-zap">to you</span>
              </h1>
              <figure className="brutal relative mt-12 hidden max-w-xs -rotate-3 rounded-3xl bg-white p-3 lg:block">
                <span className="tape -top-4 left-8 -rotate-6" aria-hidden="true" />
                <img
                  src={photo.url}
                  alt="A hand holding a little black plush pup up to a game on the screen"
                  className="aspect-square w-full rounded-2xl border-[3px] border-ink object-cover"
                />
                <Pibble
                  coat="blue"
                  accessory="bandana"
                  className="bob absolute -right-12 -bottom-10 w-32 drop-shadow-[5px_5px_0_var(--ink)]"
                />
              </figure>
            </div>

            <div className="relative rotate-1">
              <p className="sr-only">{ANNIVERSARY_MESSAGE}</p>
              <div aria-hidden="true">
                <LetterCard
                  text={`${ANNIVERSARY_MESSAGE.slice(0, shown)}${typing ? "▍" : ""}`}
                  className="min-h-96"
                />
              </div>
              <button
                type="button"
                onClick={() => setShown(full)}
                disabled={!typing}
                className="font-pixel mt-5 rounded-md border-2 border-ink bg-cream px-3 py-1 text-xs text-ink uppercase disabled:opacity-0"
              >
                skip the typing
              </button>
              <Pibble
                coat="ink"
                accessory="bow"
                className="bob pointer-events-none absolute -right-4 -bottom-24 w-36 drop-shadow-[5px_5px_0_var(--ink)] sm:w-44"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
