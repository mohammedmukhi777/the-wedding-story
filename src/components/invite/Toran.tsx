import { sectionOrder, sectionTheme, type SectionId } from "@/content/wedding";
import { svgUrl } from "@/lib/invite";

/** One repeatable tile of the hanging floral border, with drops in `beads`. */
function toranTile(beads: string): string {
  const leaf = (x: number, len: number, fill: string) =>
    `<path d="M${x} 7C${x - 8} ${len * 0.35} ${x - 6} ${len * 0.75} ${x} ${len}C${x + 6} ${len * 0.75} ${x + 8} ${len * 0.35} ${x} 7Z" fill="${fill}"/>` +
    `<path d="M${x} 9V${len - 4}" stroke="#56683F" stroke-width=".8" fill="none"/>`;
  const strand = (x: number, len: number) =>
    `<path d="M${x} 9V${len}" stroke="#F3EBD9" stroke-width="2.6" stroke-linecap="round" stroke-dasharray=".1 4.6" fill="none"/>` +
    `<circle cx="${x}" cy="${len + 5}" r="3.2" fill="${beads}"/>`;
  const rope = Array.from(
    { length: 8 },
    (_, i) =>
      `<circle cx="${6 + i * 12}" cy="5" r="2.4" fill="${i % 2 === 0 ? beads : "#F3EBD9"}"/>`,
  ).join("");
  return svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="92" viewBox="0 0 96 92">` +
      `<path d="M0 5H96" stroke="#E4D8BC" stroke-width="1.5"/>` +
      leaf(12, 56, "#6F8558") +
      leaf(36, 46, "#8A9C74") +
      leaf(60, 56, "#6F8558") +
      leaf(84, 46, "#8A9C74") +
      strand(0, 44) +
      strand(96, 44) +
      strand(24, 62) +
      strand(48, 80) +
      strand(72, 62) +
      rope +
      `</svg>`,
  );
}

const layers = sectionOrder
  .filter((id) => id !== "gate")
  .map((id) => {
    const { accent, beads } = sectionTheme[id];
    return {
      id,
      tile: toranTile(beads),
      band: `linear-gradient(to bottom, ${accent}F2 0%, ${accent}B8 28%, ${accent}40 62%, ${accent}00 100%)`,
    };
  });

/**
 * Floral border pinned to the top of the viewport. One layer per section,
 * cross-faded with opacity so the color follows the active section.
 */
export function Toran({ active }: { active: SectionId }) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-30 h-36 md:h-40">
      {layers.map((layer) => (
        <div
          key={layer.id}
          className="absolute inset-0 transition-opacity duration-700 ease-out"
          style={{ opacity: active === layer.id ? 1 : 0 }}
        >
          <div className="absolute inset-0" style={{ backgroundImage: layer.band }} />
          <div
            className="absolute inset-x-0 top-0 h-[92px] bg-repeat-x"
            style={{ backgroundImage: layer.tile, backgroundSize: "96px 92px" }}
          />
        </div>
      ))}
    </div>
  );
}
