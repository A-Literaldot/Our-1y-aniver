import { useState } from "react";
import { useFx } from "./Fx";
import { BoneIcon, HeartIcon, PawIcon, StarIcon } from "./Icons";
import { Pibble } from "./Pibble";

// Survives going to the letter and back, so the start screen shows once per visit.
let hasStarted = false;

// Every visit begins at the top: an old #section in the address makes the
// browser glide down the page behind the start screen, so undo that on start.
function jumpToTop() {
  const root = document.documentElement;
  root.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  let frames = 0;
  const settle = () => {
    window.scrollTo(0, 0);
    if (++frames < 10) requestAnimationFrame(settle);
    else root.style.scrollBehavior = "";
  };
  requestAnimationFrame(settle);
}

export function StartScreen() {
  const { party } = useFx();
  const [open, setOpen] = useState(() => !hasStarted);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 overflow-hidden bg-ink px-6 text-center text-cream">
      <div className="halftone-light absolute inset-0" aria-hidden="true" />
      <div
        className="sunburst absolute top-1/2 left-1/2 -mt-[100vmax] -ml-[100vmax] size-[200vmax]"
        aria-hidden="true"
      />
      <p className="chunky relative text-6xl leading-[0.9] text-zap sm:text-8xl">
        YEAR ONE
        <br />
        <span className="text-bubblegum">CLEARED</span>
      </p>
      <Pibble coat="ink" accessory="hat" className="bob relative w-40 sm:w-52" />
      <button
        type="button"
        onClick={() => {
          hasStarted = true;
          jumpToTop();
          setOpen(false);
          party(40);
        }}
        className="brutal press font-pixel relative rounded-full bg-zap px-8 py-4 text-lg font-bold text-ink"
      >
        <span className="blink-text">▶</span> PRESS START
      </button>
    </div>
  );
}

export function Hud() {
  return (
    <div className="font-pixel sticky top-0 z-40 flex items-center justify-between gap-3 border-b-[3px] border-ink bg-ink px-3 py-2 text-[11px] text-cream sm:px-6 sm:text-sm">
      <span className="flex items-center gap-1.5">
        <span className="hidden sm:inline">Nhi + raya</span>
        {[0, 1, 2].map((i) => (
          <HeartIcon key={i} className="w-4 text-bubblegum" />
        ))}
      </span>
    </div>
  );
}

const TAPE_WORDS = [
  "happy one year",
  "GOOD MUTT",
  "FOR PIBBLE",
  "RUB RUB RUB",
  "HAPPY ONE YEAR",
  "LOVE  YOU",
];

export function Marquee({ tone = "zap" }: { tone?: "zap" | "bubblegum" | "mint" }) {
  const bg = tone === "zap" ? "bg-zap" : tone === "bubblegum" ? "bg-bubblegum" : "bg-mint";
  const icons = [PawIcon, HeartIcon, BoneIcon, StarIcon];
  const run = (
    <div className="flex shrink-0 items-center gap-6 pr-6">
      {TAPE_WORDS.map((word, i) => {
        const Icon = icons[i % icons.length] ?? PawIcon;
        return (
          <span key={word} className="flex items-center gap-6">
            <span>{word}</span>
            <Icon className="w-7 shrink-0" />
          </span>
        );
      })}
    </div>
  );
  return (
    <div
      className={`${bg} font-display relative z-10 -mx-4 -rotate-1 overflow-hidden border-y-[3px] border-ink py-3 text-2xl whitespace-nowrap text-ink uppercase sm:text-3xl`}
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max">
        {run}
        {run}
      </div>
    </div>
  );
}
