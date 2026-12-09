import { closing, couple } from "@/content/wedding";
import { Reveal } from "./Reveal";
import { Diya, Divider, Monogram } from "./ornaments";

export function Closing() {
  return (
    <footer
      id="thanks"
      className="relative flex min-h-svh flex-col items-center justify-center px-6 pt-40 pb-32 text-center md:pt-44"
    >
      <Reveal className="flex flex-col items-center">
        <Diya className="size-24 text-gold-deep md:size-28" />
        <p className="mt-8 font-display text-2xl leading-snug text-ink italic md:text-3xl">
          {closing.message.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </Reveal>
      <Reveal className="mt-10 flex flex-col items-center" delay={0.1}>
        <Divider />
        <Monogram initials={couple.initials} className="mt-8" />
        <p className="label-caps mt-5 text-muted-foreground">{closing.signature}</p>
      </Reveal>
    </footer>
  );
}
