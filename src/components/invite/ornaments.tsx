import { motion } from "framer-motion";
import type { EventIconName } from "@/content/wedding";

/* ---------- Wreath (drawn in when the gate opens) ---------- */

const C = 200;
const R = 150;
const n = (value: number) => value.toFixed(1);
const point = (deg: number, radius = R) => {
  const a = (deg * Math.PI) / 180;
  return { x: C + radius * Math.cos(a), y: C + radius * Math.sin(a) };
};

/** A leaf or petal: an almond from `from`, `length` long, pointing along `deg`. */
function almond(from: { x: number; y: number }, deg: number, length: number, fatness: number) {
  const a = (deg * Math.PI) / 180;
  const dx = Math.cos(a);
  const dy = Math.sin(a);
  const tip = { x: from.x + dx * length, y: from.y + dy * length };
  const mid = { x: from.x + (dx * length) / 2, y: from.y + (dy * length) / 2 };
  const w = length * fatness;
  return (
    `M${n(from.x)} ${n(from.y)}` +
    `Q${n(mid.x - dy * w)} ${n(mid.y + dx * w)} ${n(tip.x)} ${n(tip.y)}` +
    `Q${n(mid.x + dy * w)} ${n(mid.y - dx * w)} ${n(from.x)} ${n(from.y)}Z`
  );
}

type Stroke = { d: string; kind: "stem" | "leaf" | "petal"; at: number };

function branch(from: number, to: number, flowers: number[]): Stroke[] {
  const a = point(from);
  const b = point(to);
  const strokes: Stroke[] = [
    { d: `M${n(a.x)} ${n(a.y)}A${R} ${R} 0 0 1 ${n(b.x)} ${n(b.y)}`, kind: "stem", at: 0 },
  ];
  const lengths = [38, 27, 42, 30, 34, 24];
  let index = 0;
  for (let deg = from + 4; deg < to; deg += 5) {
    const outward = index % 2 === 0;
    const length = (lengths[index % lengths.length] ?? 30) * (1 - ((deg - from) / (to - from)) * 0.4);
    strokes.push({
      d: almond(point(deg), deg + (outward ? 38 : 142), length, 0.34),
      kind: "leaf",
      at: (deg - from) / (to - from),
    });
    index += 1;
  }
  for (const deg of flowers) {
    const centre = point(deg, R + 4);
    for (let k = 0; k < 5; k += 1) {
      strokes.push({
        d: almond(centre, deg + k * 72, 25, 0.5),
        kind: "petal",
        at: (deg - from) / (to - from),
      });
    }
  }
  return strokes;
}

const wreathStrokes: Stroke[] = [
  ...branch(72, 216, [92, 124, 160]),
  ...branch(252, 396, [272, 304, 340]),
];

const strokeClass: Record<Stroke["kind"], string> = {
  stem: "stroke-sage",
  leaf: "stroke-sage fill-sage",
  petal: "stroke-rose fill-wreath-petal",
};

export function Wreath({ drawn, className }: { drawn: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      {...(className ? { className } : {})}
      fill="none"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Thin double ring that hints at the wreath before the gate opens. */}
      <motion.g
        className="stroke-gold"
        strokeWidth={1}
        initial={false}
        animate={{ opacity: drawn ? 0 : 0.45 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <circle cx={C} cy={C} r={172} />
        <circle cx={C} cy={C} r={158} />
      </motion.g>
      {wreathStrokes.map((stroke, i) => {
        const delay = stroke.kind === "stem" ? 0 : stroke.at * 0.75;
        const duration = stroke.kind === "stem" ? 1.2 : 0.45;
        const fill = stroke.kind === "leaf" ? 0.55 : stroke.kind === "petal" ? 1 : 0;
        return (
          <motion.path
            key={i}
            d={stroke.d}
            className={strokeClass[stroke.kind]}
            initial={{ pathLength: 0, opacity: 0, fillOpacity: 0 }}
            animate={
              drawn
                ? { pathLength: 1, opacity: 1, fillOpacity: fill }
                : { pathLength: 0, opacity: 0, fillOpacity: 0 }
            }
            transition={{
              pathLength: { duration, delay, ease: "easeInOut" },
              opacity: { duration: 0.05, delay },
              fillOpacity: { duration: 0.35, delay: delay + duration * 0.5, ease: "easeOut" },
            }}
          />
        );
      })}
    </svg>
  );
}

/* ---------- Line-art event icons ---------- */

const iconPaths: Record<EventIconName, string[]> = {
  dandiya: [
    "M22 13L42 47M42 13L22 47",
    "M19.5 14.5l5-3M39.5 11.5l5 3M39 44.5l5-3M20 41.5l5 3",
    "M43 48l-2 8M43 48l3 8M43 48l6.5 5.5M21 48l2 8M21 48l-3 8M21 48l-6.5 5.5",
    "M32 6v6M26 8.5l1.8 4.5M38 8.5l-1.8 4.5",
  ],
  kalash: [
    "M22 34C16 44 22 56 32 56C42 56 48 44 42 34",
    "M20.5 34H43.5M25 34C25 30.5 27 29.5 27 27H37C37 29.5 39 30.5 39 34",
    "M32 12C27 16 26 22 28 27M32 12C37 16 38 22 36 27M32 12V8",
    "M27 27C22 26 18 22 17 17.5C22 18.5 26 21.5 27 27ZM37 27C42 26 46 22 47 17.5C42 18.5 38 21.5 37 27Z",
    "M20.5 44Q26.3 48.5 32 44Q37.7 48.5 43.5 44",
    "M26 56H38M23.5 59.5H40.5",
  ],
  mandap: [
    "M9 20H55M14 20C14 12.5 23.5 8.5 32 8.5C40.5 8.5 50 12.5 50 20M32 8.5V4.5",
    "M14 20V54M23 20V54M41 20V54M50 20V54",
    "M14 20Q18.5 27.5 23 20Q32 31 41 20Q45.5 27.5 50 20",
    "M8 54H56M12 58H52",
    "M32 50C29 46.5 31 43.5 32 40.5C33 43.5 35 46.5 32 50ZM28 50H36",
  ],
  lotus: [
    "M32 13C26 23 26 35 32 44C38 35 38 23 32 13Z",
    "M32 44C24 42 18 34 18 23.5C24 25.5 28 30 30 36M32 44C40 42 46 34 46 23.5C40 25.5 36 30 34 36",
    "M32 44C22 46 12 42 8 33.5C14 32.5 20 34 25 38M32 44C42 46 52 42 56 33.5C50 32.5 44 34 39 38",
    "M14 52H22M28 52H36M42 52H50",
  ],
};

export function EventIcon({ name, className }: { name: EventIconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      {...(className ? { className } : {})}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export function Diya({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 96"
      aria-hidden="true"
      {...(className ? { className } : {})}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M48 10C39 23 38.5 34 48 40C57.5 34 57 23 48 10Z"
        className="fill-rose/25 stroke-rose"
      />
      <path d="M48 24C45 29 45 33 48 36C51 33 51 29 48 24Z" className="stroke-rose" />
      <path d="M48 40V46" />
      <path d="M17 46H79M20 46C22 65 34 74 48 74C62 74 74 65 76 46" />
      <path d="M26 56Q31.5 61 37 56Q42.5 61 48 56Q53.5 61 59 56Q64.5 61 70 56" />
      <path d="M39 74L35 83H61L57 74" />
      <path d="M40 66h.01M48 67.5h.01M56 66h.01" strokeWidth={2.4} />
    </svg>
  );
}

export function Monogram({ initials, className }: { initials: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-grid size-14 place-items-center rounded-full border border-gold/60 font-display text-xl tracking-[0.08em] text-gold-deep ${className ?? ""}`}
    >
      {initials}
    </span>
  );
}

export function Divider({ className }: { className?: string }) {
  return <span aria-hidden="true" className={`block h-px w-14 bg-gold/50 ${className ?? ""}`} />;
}
