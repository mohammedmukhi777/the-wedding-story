import type { CSSProperties } from "react";
import { events, sectionTheme, type SectionId } from "@/content/wedding";

/** Sticky day picker. Stays out of the way until the invitation is opened. */
export function DateBar({
  active,
  visible,
  onNavigate,
}: {
  active: SectionId;
  visible: boolean;
  onNavigate: (id: SectionId) => void;
}) {
  return (
    <nav
      aria-label="Wedding days"
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[opacity,transform] duration-500 ease-out ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <ul className="grid w-full max-w-md grid-cols-4 gap-1 rounded-full border border-border bg-card p-1.5 shadow-[0_10px_30px_-12px] shadow-ink/40">
        {events.map((event) => {
          const current = active === event.id;
          return (
            <li key={event.id} className="min-w-0">
              <a
                href={`#${event.id}`}
                aria-current={current ? "true" : undefined}
                aria-label={`${event.dateLabel}: ${event.title}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(event.id);
                }}
                style={{ "--section": sectionTheme[event.id].accent } as CSSProperties}
                className={`flex min-h-11 items-center justify-center gap-1.5 rounded-full px-1 transition-colors duration-300 ${
                  current ? "bg-section text-paper" : "text-ink hover:bg-secondary"
                }`}
              >
                <span className="text-[0.6875rem] tracking-[0.2em] uppercase">{event.day}</span>
                <span className="font-display text-xl leading-none">{event.dayNumber}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
