import { Link } from "@tanstack/react-router";
import { useState, type CSSProperties, type MouseEvent } from "react";
import photo from "@/assets/our-chaos.jpg.asset.json";
import {
  ANNIVERSARY_MESSAGE,
  HER_NAME,
  MEMORIES,
  PET_LINES,
  TREATS,
} from "./content";
import { useFx } from "./Fx";
import { BoneIcon, HeartIcon, PawIcon, Starburst, StarIcon } from "./Icons";
import { Pibble } from "./Pibble";
import { useReveal } from "./useReveal";

const PHOTO_ALT = "A hand holding a little black plush pup up to a game on the screen";

function Eyebrow({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span
      className={`brutal-sm font-pixel inline-block -rotate-2 rounded-full bg-cream px-4 py-1.5 text-xs text-ink uppercase sm:text-sm ${className}`}
    >
      {children}
    </span>
  );
}

export function Hero() {
  const { burst } = useFx();
  const [pets, setPets] = useState(0);
  const line = PET_LINES[(pets - 1 + PET_LINES.length) % PET_LINES.length] ?? "wag";

  function pet(event: MouseEvent<HTMLButtonElement>) {
    setPets((n) => n + 1);
    const box = event.currentTarget.getBoundingClientRect();
    burst(box.left + box.width / 2, box.top + box.height / 3, 14);
  }

  return (
    <section className="relative overflow-hidden bg-volt text-cream">
      <div
        className="sunburst absolute top-1/2 left-1/2 -mt-[110vmax] -ml-[110vmax] size-[220vmax]"
        aria-hidden="true"
      />
      <div className="halftone absolute inset-0" aria-hidden="true" />

      <StarIcon className="wiggle absolute top-10 left-[6%] w-10 text-zap drop-shadow-[3px_3px_0_var(--ink)]" />
      <StarIcon className="wiggle absolute top-[46%] left-[46%] hidden w-8 text-mint drop-shadow-[3px_3px_0_var(--ink)] lg:block" />
      <HeartIcon className="bob absolute top-24 right-[8%] w-12 text-bubblegum drop-shadow-[3px_3px_0_var(--ink)]" />
      <BoneIcon className="wiggle absolute bottom-10 left-[40%] w-20 text-cream drop-shadow-[3px_3px_0_var(--ink)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pt-14 pb-24 lg:grid-cols-[1.15fr_1fr] lg:gap-6 lg:pt-20">
        <div>
          <Eyebrow>our one year anniversary</Eyebrow>
          <h1 className="chunky mt-6 text-[clamp(3.6rem,12vw,9.5rem)] leading-[0.86] text-cream uppercase">
            happy
            <br />
            one year,
            <br />
            <span className="inline-block -rotate-3 text-zap">{HER_NAME}</span>
            <PawIcon className="wiggle ml-3 inline-block w-[0.7em] text-bubblegum drop-shadow-[4px_4px_0_var(--ink)]" />
          </h1>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/letter"
              className="brutal press font-display rounded-full bg-bubblegum px-7 py-4 text-xl text-ink uppercase"
            >
              read my full letter →
            </Link>
            {/* A button, not a #treats link: a hash left in the address makes the next visit open mid-page. */}
            <button
              type="button"
              onClick={() => document.getElementById("treats")?.scrollIntoView({ behavior: "smooth" })}
              className="brutal press font-display rounded-full bg-zap px-7 py-4 text-xl text-ink uppercase"
            >
              open your goodies
            </button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md pb-28 lg:max-w-none">
          <div className="absolute -top-8 -right-2 z-20 w-32 sm:w-40">
            <Starburst className="spin-slow w-full text-zap" />
            <span className="font-display absolute inset-0 flex -rotate-12 flex-col items-center justify-center text-center text-ink">
              <span className="text-4xl leading-none sm:text-5xl">1</span>
              <span className="text-sm leading-none uppercase sm:text-base">whole year</span>
            </span>
          </div>

          <figure className="brutal relative rotate-3 rounded-3xl bg-cream p-3 pb-4 transition-transform duration-300 hover:rotate-0">
            <span className="tape -top-4 left-8 -rotate-6" aria-hidden="true" />
            <img
              src={photo.url}
              alt={PHOTO_ALT}
              fetchPriority="high"
              className="aspect-square w-full rounded-2xl border-[3px] border-ink object-cover"
            />
            <figcaption className="font-hand pt-3 text-center text-2xl font-bold text-ink">
              {"\n"}
            </figcaption>
          </figure>

          <div className="absolute -bottom-2 -left-2 z-20 flex items-end gap-2 sm:-left-8 lg:-left-28">
            <button
              type="button"
              onClick={pet}
              className="w-40 cursor-grab transition-transform hover:scale-105 active:scale-95 sm:w-52"
              aria-label="Pet the pibble"
            >
              <Pibble coat="ink" accessory="bow" className="bob w-full drop-shadow-[6px_6px_0_var(--ink)]" />
            </button>
            <p
              key={pets}
              aria-live="polite"
              className="brutal-sm pop-in font-hand mb-16 rounded-2xl rounded-bl-none bg-cream px-4 py-2 text-xl font-bold text-ink"
            >
              {pets === 0 ? "pet me!!" : `${line} (${pets})`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Scrapbook() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.05);

  return (
    <section className="halftone relative overflow-hidden bg-cream px-5 pt-20 pb-28">
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        <HeartIcon className="bob absolute top-[16%] left-[9%] w-20 -rotate-12 text-bubblegum drop-shadow-[4px_4px_0_var(--ink)]" />
        <StarIcon className="wiggle absolute top-[48%] left-[17%] w-14 text-zap drop-shadow-[4px_4px_0_var(--ink)]" />
        <PawIcon className="absolute bottom-[14%] left-[7%] w-24 rotate-12 text-volt drop-shadow-[4px_4px_0_var(--ink)]" />
        <StarIcon className="wiggle absolute top-[14%] right-[15%] w-16 text-mint drop-shadow-[4px_4px_0_var(--ink)]" />
        <BoneIcon className="bob absolute top-[44%] right-[6%] w-28 rotate-12 text-white drop-shadow-[4px_4px_0_var(--ink)]" />
        <HeartIcon className="absolute right-[6%] bottom-[10%] w-16 rotate-12 text-bubblegum drop-shadow-[4px_4px_0_var(--ink)]" />
      </div>
      <div ref={ref} className="relative mx-auto max-w-xl">
        {MEMORIES.map((memory) => (
          <figure
            key={memory.title}
            className={`reveal brutal relative rounded-2xl bg-white p-4 pb-5 transition-[rotate,scale] duration-300 hover:scale-105 hover:rotate-0 ${visible ? "is-in" : ""}`}
            style={{ "--tilt": memory.tilt } as CSSProperties}
          >
            <span className="tape -top-4 left-1/2 -ml-14 rotate-2" aria-hidden="true" />
            <div className="bg-volt overflow-hidden rounded-xl border-[3px] border-ink">
              <img
                src={photo.url}
                alt={PHOTO_ALT}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </div>
            <figcaption className="pt-4 text-center text-ink">
              <span className="font-display block text-3xl uppercase">{memory.title}</span>
              <span className="font-hand block text-2xl leading-snug font-bold">{memory.note}</span>
            </figcaption>
            <Pibble
              coat={memory.coat}
              accessory={memory.accessory}
              className="bob absolute -right-4 -bottom-20 w-28 drop-shadow-[5px_5px_0_var(--ink)] sm:-right-20 sm:-bottom-16 sm:w-40"
            />
          </figure>
        ))}
      </div>
    </section>
  );
}

export function LetterCard({ text, className = "" }: { text: string; className?: string }) {
  return (
    <article
      className={`brutal relative rounded-2xl bg-cream px-6 pt-12 pb-8 text-ink sm:px-12 ${className}`}
    >
      <span className="tape -top-4 left-10 -rotate-3" aria-hidden="true" />
      <span className="tape -top-4 right-10 rotate-3" aria-hidden="true" />
      <p className="lined-paper font-hand text-2xl font-bold whitespace-pre-wrap sm:text-3xl">
        {text}
      </p>
      <div className="mt-6 flex items-center justify-end gap-3 pr-24 sm:pr-28">
        <span className="font-pixel text-xs uppercase">one year of us</span>
        <PawIcon className="w-9 -rotate-12 text-bubblegum" />
      </div>
    </article>
  );
}

export function LoveLetter() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.2);
  return (
    <section className="relative overflow-hidden bg-bubblegum px-5 py-24">
      <div className="halftone absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl">
        <div className="text-center">
          <Eyebrow>a little something from me to you</Eyebrow>
          <h2 className="chunky mt-6 text-5xl text-cream uppercase sm:text-7xl">my letter</h2>
        </div>
        <div
          ref={ref}
          className={`reveal relative mt-12 ${visible ? "is-in" : ""}`}
          style={{ "--tilt": "-1.5deg" } as CSSProperties}
        >
          <LetterCard text={ANNIVERSARY_MESSAGE} />
          <Pibble
            coat="bubblegum"
            accessory="crown"
            className="bob absolute -right-4 -bottom-20 w-32 drop-shadow-[5px_5px_0_var(--ink)] sm:-right-16 sm:w-44"
          />
        </div>
      </div>
    </section>
  );
}

export function TreatBasket() {
  const { burst, party } = useFx();
  const [opened, setOpened] = useState<number[]>([]);
  const allOpen = opened.length === TREATS.length;

  function open(index: number, event: MouseEvent<HTMLButtonElement>) {
    if (opened.includes(index)) return;
    const next = [...opened, index];
    setOpened(next);
    const box = event.currentTarget.getBoundingClientRect();
    burst(box.left + box.width / 2, box.top + box.height / 2, 16);
    if (next.length === TREATS.length) window.setTimeout(() => party(60), 500);
  }

  return (
    <section id="treats" className="relative scroll-mt-12 overflow-hidden bg-ink px-5 pt-20 pb-16 text-cream">
      <div className="halftone-light absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="chunky text-5xl leading-[0.95] text-zap uppercase sm:text-7xl">
            YOUR ANNIVERSARY
            <br />
            BASKET
          </h2>
        </div>
        <div className="relative mx-auto mt-12 max-w-3xl">
          <Pibble
            coat="fawn"
            accessory="hat"
            className="bob absolute top-1/2 -left-44 hidden w-36 -translate-y-1/2 lg:block"
          />
          <Pibble
            coat="white"
            accessory="crown"
            className="bob absolute top-1/2 -right-44 hidden w-36 -translate-y-1/2 lg:block"
          />
          <div className="grid gap-7 sm:grid-cols-2">
          {TREATS.map((treat, i) => {
            const isOpen = opened.includes(i);
            return (
              <button
                key={treat.label}
                type="button"
                onClick={(event) => open(i, event)}
                aria-pressed={isOpen}
                aria-label={isOpen ? treat.label : `Unwrap goodie ${i + 1}`}
                className={`flip h-72 text-ink ${isOpen ? "is-open" : "cursor-pointer"}`}
              >
                <span className="flip-inner relative block size-full">
                  <span
                    className={`flip-face brutal absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl shadow-[7px_7px_0_var(--bubblegum)] ${i % 2 === 0 ? "bg-zap" : "bg-mint"}`}
                  >
                    <span className="font-display wiggle text-8xl">?</span>
                    <span className="font-pixel text-sm uppercase">unwrap me</span>
                  </span>
                  <span className="flip-face flip-back brutal absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-3xl bg-cream p-5 shadow-[7px_7px_0_var(--bubblegum)]">
                    <Pibble coat={treat.coat} accessory={treat.accessory} className="h-28" />
                    <span className="font-hand text-2xl leading-tight font-bold">{treat.label}</span>
                    <span className="font-pixel border-t-2 border-dashed border-ink pt-1.5 text-[10px] uppercase">
                      coupon · never expires
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
          </div>
        </div>
        <p
          role="status"
          className="font-display mt-10 min-h-10 text-center text-2xl text-bubblegum uppercase sm:text-3xl"
        >
          {allOpen && (
            <span className="pop-in inline-flex items-center gap-3">
              <BoneIcon className="w-12" /> that is all of them, good girl. happy anniversary.
            </span>
          )}
        </p>
      </div>
    </section>
  );
}

export function DreamSection() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.2);
  return (
    <section className="halftone bg-mint px-5 py-24 text-ink">
      <div
        ref={ref}
        className={`reveal mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 ${visible ? "is-in" : ""}`}
      >
        <figure className="brutal relative mx-auto w-full max-w-md -rotate-3 rounded-3xl bg-white p-3 pb-4 transition-transform duration-300 hover:rotate-0">
          <span className="tape -top-4 right-10 rotate-6" aria-hidden="true" />
          <img
            src={photo.url}
            alt={PHOTO_ALT}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-2xl border-[3px] border-ink object-cover"
          />
          <figcaption className="font-hand pt-3 text-center text-2xl font-bold">
            our little world
          </figcaption>
          <Pibble
            coat="blue"
            accessory="bandana"
            className="bob absolute -right-10 -bottom-12 w-32 drop-shadow-[5px_5px_0_var(--ink)] sm:w-40"
          />
        </figure>
        <div>
          <Eyebrow className="bg-zap">what I wish for year two</Eyebrow>
          <h2 className="chunky mt-6 text-5xl leading-[0.95] text-cream uppercase sm:text-6xl">
            MORE LAUGHS, YOU BEING OKAY, MORE YOU AND ME
          </h2>
          <p className="mt-8 text-xl font-bold">
            We have had ups and downs, but I still want the ordinary days with you. More late
            nights, more silly moments, more memories that feel like they belong only to us.
          </p>
          <p className="mt-4 text-xl font-bold">
            I am proud of your growth and the person you have become. I do not want to give up on
            you; I want to keep choosing us, one day at a time.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-ink px-5 pt-16 pb-12 text-center text-cream">
      <div className="mx-auto flex max-w-3xl items-end justify-center gap-2 sm:gap-6">
        <Pibble coat="fawn" accessory="hat" className="bob w-20 sm:w-28" />
        <Pibble coat="ink" accessory="bow" className="w-28 sm:w-40" />
        <Pibble coat="bubblegum" accessory="crown" className="bob w-20 sm:w-28" />
      </div>
      <p className="font-hand mt-8 text-2xl">happy one year, pibble. here is to forever.</p>
    </footer>
  );
}
