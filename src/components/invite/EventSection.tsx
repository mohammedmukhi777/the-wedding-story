import { MapPin } from "lucide-react";
import type { CSSProperties } from "react";
import { directionsLabel, sectionTheme, type WeddingEvent } from "@/content/wedding";
import { Reveal } from "./Reveal";
import { Divider, EventIcon } from "./ornaments";

export function EventSection({ event }: { event: WeddingEvent }) {
  const titleId = `${event.id}-title`;
  return (
    <section
      id={event.id}
      aria-labelledby={titleId}
      style={{ "--section": sectionTheme[event.id].accent } as CSSProperties}
      className="relative flex min-h-svh flex-col items-center justify-center px-6 pt-40 pb-32 text-center md:pt-44"
    >
      <Reveal className="flex flex-col items-center">
        <span className="grid size-24 place-items-center rounded-full border border-section/40 text-section md:size-28">
          <EventIcon name={event.icon} className="size-14 md:size-16" />
        </span>
        <p className="label-caps mt-8 text-gold-deep">{event.dateLabel}</p>
        <h2
          id={titleId}
          className="display-caps mt-4 pl-[0.2em] text-[clamp(1.75rem,8.5vw,3.5rem)] leading-tight text-section"
        >
          {event.title}
        </h2>
        <p className="mt-5 font-display text-xl leading-snug text-ink italic md:text-2xl">
          {event.tagline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </Reveal>

      <Reveal className="mt-8 flex flex-col items-center" delay={0.1}>
        <Divider />
        <p className="mt-8 font-display text-4xl text-ink md:text-5xl">
          <time dateTime={event.timeIso}>{event.time}</time>
        </p>
        <address className="mt-6 not-italic">
          <span className="block font-display text-2xl font-medium text-ink md:text-3xl">
            {event.venue}
          </span>
          <span className="mt-2 block font-display text-lg leading-snug text-muted-foreground md:text-xl">
            {event.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </span>
        </address>
        <a
          href={event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${directionsLabel} to ${event.venue} (opens Google Maps)`}
          className="label-caps mt-9 inline-flex min-h-12 items-center gap-2.5 rounded-full border border-section px-7 text-section transition-colors duration-300 hover:bg-section hover:text-paper"
        >
          <MapPin aria-hidden="true" className="size-4" strokeWidth={1.5} />
          {directionsLabel}
        </a>
      </Reveal>
    </section>
  );
}
