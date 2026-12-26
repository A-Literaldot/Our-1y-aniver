import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { BoneIcon, HeartIcon, PawIcon, StarIcon } from "./Icons";

type Kind = "heart" | "paw" | "bone" | "star";

interface Particle {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rot: number;
  size: number;
  kind: Kind;
  color: string;
}

interface FxValue {
  /** Throw a burst of hearts, paws and bones from a point on screen. */
  burst: (x: number, y: number, count: number) => void;
  /** Burst from the middle of the screen. */
  party: (count: number) => void;
  boops: number;
  boop: () => void;
}

const KINDS: Kind[] = ["heart", "heart", "paw", "bone", "star"];
const COLORS = ["var(--bubblegum)", "var(--zap)", "var(--mint)", "var(--cream)", "var(--volt)"];

const FxContext = createContext<FxValue | null>(null);

export function useFx(): FxValue {
  const value = useContext(FxContext);
  if (!value) throw new Error("useFx must be used inside FxProvider");
  return value;
}

function pick<T>(list: readonly T[], fallback: T): T {
  return list[Math.floor(Math.random() * list.length)] ?? fallback;
}

export function FxProvider({ children }: { children: ReactNode }) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [boops, setBoops] = useState(0);
  const nextId = useRef(0);

  const burst = useCallback((x: number, y: number, count: number) => {
    const fresh: Particle[] = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const reach = 70 + Math.random() * (count > 10 ? 320 : 140);
      return {
        id: nextId.current++,
        x,
        y,
        dx: Math.cos(angle) * reach,
        dy: Math.sin(angle) * reach - 60,
        rot: Math.random() * 540 - 270,
        size: 18 + Math.random() * 26,
        kind: pick(KINDS, "heart"),
        color: pick(COLORS, "var(--bubblegum)"),
      };
    });
    const ids = new Set(fresh.map((p) => p.id));
    setParticles((prev) => [...prev.slice(-140), ...fresh]);
    window.setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 1300);
  }, []);

  const party = useCallback(
    (count: number) => burst(window.innerWidth / 2, window.innerHeight / 2, count),
    [burst],
  );

  const boop = useCallback(() => {
    setBoops((n) => n + 1);
    party(26);
  }, [party]);

  useEffect(() => {
    function onPointer(event: PointerEvent) {
      burst(event.clientX, event.clientY, 5);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "b" || event.repeat) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      boop();
    }
    window.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [burst, boop]);

  const value = useMemo(() => ({ burst, party, boops, boop }), [burst, party, boops, boop]);

  return (
    <FxContext.Provider value={value}>
      {children}
      <div aria-hidden="true">
        {particles.map((p) => {
          const style = {
            "--x": `${p.x}px`,
            "--y": `${p.y}px`,
            "--dx": `${p.dx}px`,
            "--dy": `${p.dy}px`,
            "--rot": `${p.rot}deg`,
            width: p.size,
            color: p.color,
          } as CSSProperties;
          const Icon =
            p.kind === "paw"
              ? PawIcon
              : p.kind === "bone"
                ? BoneIcon
                : p.kind === "star"
                  ? StarIcon
                  : HeartIcon;
          return (
            <span key={p.id} className="fx-particle" style={style}>
              <Icon className="w-full drop-shadow-[2px_2px_0_var(--ink)]" />
            </span>
          );
        })}
      </div>
    </FxContext.Provider>
  );
}
