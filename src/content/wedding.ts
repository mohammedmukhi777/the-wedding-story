/**
 * All invitation content lives here. Edit names, dates, venues, map links
 * and per-section colors in this one file.
 */

export type EventId = "sangeet" | "wedding-rituals" | "wedding" | "reception";
export type SectionId = "gate" | "hero" | EventId | "thanks";
export type EventIconName = "dandiya" | "kalash" | "mandap" | "lotus";

export const site = {
  title: "Neel & Himaxi · 12.12.2026",
  description:
    "Together with our families, Neel and Himaxi invite you to celebrate their wedding on Saturday, 12 December 2026 in Ahmedabad, Gujarat.",
};

export const couple = {
  initials: "NH",
  first: "Neel",
  second: "Himaxi",
  gateLabel: "Wedding Invitation",
  gateDate: "12·12·2026",
  gateHint: "Tap to open",
  intro: "Together with our families,",
  invite: "invite you to celebrate our wedding",
  weekday: "Saturday,",
  dateLong: "12 December 2026",
  dateIso: "2026-12-12",
  city: "Ahmedabad, Gujarat",
  illustrationAlt:
    "Watercolour illustration of Neel in a blush sherwani and Himaxi in a blush lehenga, standing together among roses and jasmine",
};

export type WeddingEvent = {
  id: EventId;
  icon: EventIconName;
  /** Shown on the date pill */
  day: string;
  dayNumber: string;
  dateLabel: string;
  title: string;
  tagline: string[];
  time: string;
  timeIso: string;
  venue: string;
  address: string[];
  mapsUrl: string;
};

export const events: WeddingEvent[] = [
  {
    id: "sangeet",
    icon: "dandiya",
    day: "Thu",
    dayNumber: "10",
    dateLabel: "Thursday, 10 December",
    title: "Sangeet Sandhya",
    tagline: ["An evening of music,", "raas and garba."],
    time: "6:00 pm",
    timeIso: "2026-12-10T18:00+05:30",
    venue: "Jiviba Party Plot",
    address: ["Kotbi, Gandhinagar"],
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jiviba+Party+Plot+Kotbi+Gandhinagar",
  },
  {
    id: "wedding-rituals",
    icon: "kalash",
    day: "Fri",
    dayNumber: "11",
    dateLabel: "Friday, 11 December",
    title: "Wedding Rituals",
    tagline: ["Traditional ceremonies", "at home with family."],
    time: "1:00 pm",
    timeIso: "2026-12-11T13:00+05:30",
    venue: "At our home",
    address: ["2/A Sarvajanik Society,", "opposite K.R. Rawal School,", "Ranip, Ahmedabad"],
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sarvajanik+Society+opposite+K.R.+Rawal+School+Ranip+Ahmedabad",
  },
  {
    id: "wedding",
    icon: "mandap",
    day: "Sat",
    dayNumber: "12",
    dateLabel: "Saturday, 12 December",
    title: "The Wedding",
    tagline: ["With your blessings,", "we begin our forever."],
    time: "5:00 pm",
    timeIso: "2026-12-12T17:00+05:30",
    venue: "Rasleela Party Plot",
    address: ["Nikol, Ahmedabad"],
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rasleela+Party+Plot+Nikol+Ahmedabad",
  },
  {
    id: "reception",
    icon: "lotus",
    day: "Sun",
    dayNumber: "13",
    dateLabel: "Sunday, 13 December",
    title: "Reception",
    tagline: ["An evening to celebrate", "with the newlyweds."],
    time: "6:30 pm",
    timeIso: "2026-12-13T18:30+05:30",
    venue: "Madhuvan Party Plot",
    address: ["Kotbi, Gandhinagar"],
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Madhuvan+Party+Plot+Kotbi+Gandhinagar",
  },
];

export const closing = {
  message: ["Your presence and blessings will", "make our beginning complete."],
  signature: "With love, Neel & Himaxi",
};

export const directionsLabel = "Get directions";

/** Page order, top to bottom. */
export const sectionOrder: SectionId[] = [
  "gate",
  "hero",
  "sangeet",
  "wedding-rituals",
  "wedding",
  "reception",
  "thanks",
];

/**
 * Colors per section: `accent` tints titles, buttons, the active date pill and
 * the top border band; `beads` colors the hanging drops of the border;
 * `petals` are the falling petal colors while that section is on screen.
 */
export const sectionTheme: Record<SectionId, { accent: string; beads: string; petals: string[] }> =
  {
    gate: { accent: "#7C8B6B", beads: "#C98F86", petals: ["#C98F86", "#E3B5AD", "#A9B59A"] },
    hero: { accent: "#C98F86", beads: "#F7F3EA", petals: ["#C98F86", "#E3B5AD", "#A9B59A"] },
    sangeet: { accent: "#7A2A4A", beads: "#E39A45", petals: ["#E39A45", "#EDB95E", "#E58B6A"] },
    "wedding-rituals": {
      accent: "#1F4A4A",
      beads: "#E28A9B",
      petals: ["#C4455C", "#E28A9B", "#F0B6BF", "#E58B6A"],
    },
    wedding: { accent: "#7A1F2B", beads: "#E6A94E", petals: ["#E6B44C", "#EDC873", "#E58B6A"] },
    reception: {
      accent: "#2F4A38",
      beads: "#E9A0B0",
      petals: ["#E9A0B0", "#F0B6BF", "#C4455C", "#F0A070"],
    },
    thanks: { accent: "#A8823C", beads: "#C98F86", petals: ["#C98F86", "#E3B5AD", "#E6B44C"] },
  };
