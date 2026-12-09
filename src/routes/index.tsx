import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

import { Closing } from "@/components/invite/Closing";
import { DateBar } from "@/components/invite/DateBar";
import { EventSection } from "@/components/invite/EventSection";
import { Gate } from "@/components/invite/Gate";
import { Hero } from "@/components/invite/Hero";
import { PaperGrain } from "@/components/invite/PaperGrain";
import { Petals } from "@/components/invite/Petals";
import { Toran } from "@/components/invite/Toran";
import { events, sectionOrder, sectionTheme, site, type SectionId } from "@/content/wedding";
import { isSectionId, paperPattern, scrollToSection } from "@/lib/invite";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: site.title },
      { name: "description", content: site.description },
      { property: "og:title", content: site.title },
      { property: "og:description", content: site.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

/** Wreath draw (1.2s) plus a 400ms pause before the page opens. */
const OPEN_DELAY_MS = 1600;

function Index() {
  const [active, setActive] = useState<SectionId>("gate");
  const [opened, setOpened] = useState(false);
  const openTimer = useRef<number | undefined>(undefined);

  // Track which section sits across the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && isSectionId(entry.target.id)) {
            const id = entry.target.id;
            setActive(id);
            if (id !== "gate") setOpened(true);
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const id of sectionOrder) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => {
      observer.disconnect();
      window.clearTimeout(openTimer.current);
    };
  }, []);

  const navigate = useCallback((id: SectionId) => {
    scrollToSection(id);
    window.history.replaceState(window.history.state, "", `#${id}`);
  }, []);

  const openGate = useCallback(() => {
    setOpened(true);
    window.clearTimeout(openTimer.current);
    openTimer.current = window.setTimeout(() => navigate("hero"), OPEN_DELAY_MS);
  }, [navigate]);

  const activeEvent = events.find((event) => event.id === active);

  return (
    <MotionConfig reducedMotion="user">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{ backgroundImage: paperPattern, backgroundSize: "80px 140px" }}
      />
      <Toran active={active} />
      <Petals colors={sectionTheme[active].petals} />

      <main className="relative z-10">
        <Gate opened={opened} onOpen={openGate} />
        <Hero onNavigate={navigate} />
        {events.map((event) => (
          <EventSection key={event.id} event={event} />
        ))}
      </main>
      <div className="relative z-10">
        <Closing />
      </div>

      <DateBar active={active} visible={active !== "gate"} onNavigate={navigate} />
      <p aria-live="polite" className="sr-only">
        {activeEvent ? `${activeEvent.dateLabel}: ${activeEvent.title}` : ""}
      </p>
      <PaperGrain />
    </MotionConfig>
  );
}
