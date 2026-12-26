import type { Accessory, Coat } from "./Pibble";

export const HER_NAME = "PIBBLE";

export const ANNIVERSARY_MESSAGE = `hey babe first i want to apologize for ruining this because of my bad mental health but regardless of this happy one year to us, i love you and appreciate you. we had ups and downs but i dont want to give up on you and i am proud of your growth and the person youve become.`;

export interface Memory {
  title: string;
  note: string;
  coat: Coat;
  accessory: Accessory;
  tilt: string;
}

export const MEMORIES: Memory[] = [
  {
    title: "US TIME",
    note: "you, me, and stitch and bunni ingame hehe",
    coat: "blue",
    accessory: "bandana",
    tilt: "-3deg",
  },
];

export const TREATS: { label: string; coat: Coat; accessory: Accessory }[] = [
  { label: "one unlimited belly rub pass, redeemable forever", coat: "brindle", accessory: "bow" },
  { label: "Late-night gaming sessions, no complaining", coat: "blue", accessory: "bandana" },
];

export const PET_LINES = [
  "wag wag wag",
  "more pets pls",
  "good girl detected",
  "*happy pibble noises*",
  "tail going 200 mph",
  "i love you",
];
