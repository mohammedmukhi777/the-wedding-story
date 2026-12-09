import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import illustration from "@/assets/couple-illustration.webp.asset.json";
import { couple, events } from "@/content/wedding";
import type { SectionId } from "@/content/wedding";
import { Reveal } from "./Reveal";
import { Divider } from "./ornaments";

export function Hero({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  const first = events[0];
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col items-center bg-linear-to-b from-rose/25 via-rose/5 to-transparent px-6 pt-36 pb-28 text-center md:pt-44"
    >
      <Reveal className="flex flex-col items-center">
        <p className="font-display text-xl text-ink italic md:text-2xl">{couple.intro}</p>
        <h1
          id="hero-title"
          className="display-caps mt-6 flex flex-col items-center text-[clamp(2.75rem,14vw,5.5rem)] leading-[1.05] text-rose-deep"
        >
          <span className="pl-[0.2em]">{couple.first}</span>
          <span className="my-1 text-[0.5em] tracking-normal text-gold normal-case italic">
            &amp;
          </span>
          <span className="pl-[0.2em]">{couple.second}</span>
        </h1>
        <p className="mt-6 font-display text-xl text-ink italic md:text-2xl">{couple.invite}</p>
      </Reveal>

      <Reveal className="mt-8 flex flex-col items-center" delay={0.1}>
        <Divider />
        <p className="label-caps mt-6 text-gold-deep">{couple.weekday}</p>
        <p className="display-caps mt-2 text-2xl text-ink md:text-3xl">
          <time dateTime={couple.dateIso}>{couple.dateLong}</time>
        </p>
        <p className="mt-3 font-display text-lg text-muted-foreground italic">{couple.city}</p>
      </Reveal>

      <Reveal className="mt-8 w-full max-w-sm md:max-w-md" delay={0.15}>
        <img
          src={illustration.url}
          alt={couple.illustrationAlt}
          width={960}
          height={1026}
          loading="lazy"
          className="soft-edges h-auto w-full mix-blend-multiply"
        />
      </Reveal>

      {first ? (
        <motion.a
          href={`#${first.id}`}
          onClick={(event) => {
            event.preventDefault();
            onNavigate(first.id);
          }}
          aria-label={`Scroll to ${first.title}`}
          className="mt-8 grid size-12 shrink-0 place-items-center rounded-full bg-ink text-paper"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, ease: "easeInOut", repeat: Infinity }}
        >
          <ChevronDown aria-hidden="true" className="size-5" strokeWidth={1.5} />
        </motion.a>
      ) : null}
    </section>
  );
}
