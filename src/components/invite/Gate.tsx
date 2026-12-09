import { motion } from "framer-motion";
import { couple } from "@/content/wedding";
import { Wreath } from "./ornaments";

/** Full-screen cover. One tap draws the wreath, then the page opens. */
export function Gate({ opened, onOpen }: { opened: boolean; onOpen: () => void }) {
  return (
    <section id="gate" aria-label="Invitation cover" className="relative min-h-svh">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open the wedding invitation of ${couple.first} and ${couple.second}`}
        className="flex min-h-svh w-full cursor-pointer flex-col items-center justify-between px-6 py-12 text-center focus-visible:-outline-offset-8 md:py-16"
      >
        <span className="label-caps text-gold-deep">{couple.gateLabel}</span>

        <span className="relative grid aspect-square w-[min(84vw,52svh,30rem)] place-items-center">
          <Wreath drawn={opened} className="absolute inset-0 size-full" />
          <motion.span
            className="relative flex flex-col items-center"
            initial={false}
            animate={{ scale: opened ? 1.06 : 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <span className="font-display text-[clamp(4rem,22vw,7.5rem)] leading-none tracking-[0.06em] text-gold">
              {couple.initials}
            </span>
            <span className="mt-3 font-display text-lg tracking-[0.3em] text-ink md:text-xl">
              {couple.gateDate}
            </span>
          </motion.span>
        </span>

        <motion.span
          className="label-caps text-muted-foreground"
          initial={false}
          animate={{ opacity: opened ? 0 : 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {couple.gateHint}
        </motion.span>
      </button>
    </section>
  );
}
