import { createFileRoute } from "@tanstack/react-router";
import { Hud, Marquee, StartScreen } from "@/components/anniversary/Chrome";
import {
  DreamSection,
  Footer,
  Hero,
  LoveLetter,
  Scrapbook,
  TreatBasket,
} from "@/components/anniversary/Sections";

const TITLE = "One Year Ani | Happy One Year, Pibbles";
const DESCRIPTION = "One whole year of us: a letter, a goodie basket and a lot of pibbles.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="overflow-x-clip bg-ink">
      <StartScreen />
      <Hud />
      <main>
        <Hero />
        <Marquee tone="zap" />
        <Scrapbook />
        <LoveLetter />
        <Marquee tone="mint" />
        <TreatBasket />
        <DreamSection />
        <Marquee tone="bubblegum" />
      </main>
      <Footer />
    </div>
  );
}
