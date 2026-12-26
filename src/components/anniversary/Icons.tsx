interface IconProps {
  className?: string;
}

export function PawIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden="true">
      <ellipse cx="32" cy="42" rx="14" ry="12" />
      <ellipse cx="14" cy="26" rx="6.5" ry="8.5" transform="rotate(-20 14 26)" />
      <ellipse cx="26" cy="16" rx="6.5" ry="9" transform="rotate(-8 26 16)" />
      <ellipse cx="40" cy="16" rx="6.5" ry="9" transform="rotate(8 40 16)" />
      <ellipse cx="51" cy="26" rx="6.5" ry="8.5" transform="rotate(20 51 26)" />
    </svg>
  );
}

export function HeartIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 29" className={className} fill="currentColor" aria-hidden="true">
      <path d="M23.6 0c-3.4 0-6.3 2.7-7.6 5.6C14.7 2.7 11.8 0 8.4 0 3.8 0 0 3.8 0 8.4c0 9.4 9.5 11.9 16 20.2 6.1-8.2 16-11.1 16-20.2C32 3.8 28.2 0 23.6 0z" />
    </svg>
  );
}

export function BoneIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 64 28" className={className} fill="currentColor" aria-hidden="true">
      <circle cx="9" cy="8" r="7.5" />
      <circle cx="9" cy="20" r="7.5" />
      <circle cx="55" cy="8" r="7.5" />
      <circle cx="55" cy="20" r="7.5" />
      <rect x="9" y="8" width="46" height="12" />
    </svg>
  );
}

export function StarIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16 0c1.6 9.6 6.4 14.4 16 16-9.6 1.6-14.4 6.4-16 16-1.6-9.6-6.4-14.4-16-16C9.6 14.400 14.4 9.6 16 0z" />
    </svg>
  );
}

const BURST_POINTS = Array.from({ length: 32 }, (_, i) => {
  const r = i % 2 === 0 ? 50 : 40;
  const a = (i / 32) * Math.PI * 2;
  return `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

/** Spiky price-tag style badge shape. */
export function Starburst({ className = "" }: IconProps) {
  return (
    <svg viewBox="-4 -4 108 108" className={className} aria-hidden="true">
      <polygon
        points={BURST_POINTS}
        fill="currentColor"
        stroke="var(--ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
