/**
 * Edge between a light and a dark band. The block takes the colour of the band
 * above and the SVG shape is filled with the colour of the band below, so the
 * cut is angled or curved instead of a ruler-straight line.
 *   slope-up   lower band rises toward the right
 *   slope-down lower band falls toward the right
 *   curve      lower band bows upward in the middle (a gentle arch)
 */
type Shape = "slope-up" | "slope-down" | "curve";

const PATHS: Record<Shape, string> = {
  "slope-up": "M0 100 L100 0 L100 100 Z",
  "slope-down": "M0 0 L100 100 L0 100 Z",
  curve: "M0 100 C 30 20, 70 20, 100 100 Z",
};

export function BandEdge({
  shape,
  from,
  to,
}: {
  shape: Shape;
  from: "mist" | "night";
  to: "mist" | "night";
}) {
  const bg = from === "mist" ? "bg-mist" : "bg-night";
  const fill = to === "mist" ? "fill-mist" : "fill-night";
  return (
    <div aria-hidden="true" className={`${bg} -mb-px h-[clamp(1.75rem,4.2vw,4.25rem)] w-full leading-none`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="block h-full w-full">
        <path d={PATHS[shape]} className={fill} />
      </svg>
    </div>
  );
}
