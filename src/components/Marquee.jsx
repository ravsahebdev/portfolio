/**
 * Continuous horizontal scroll strip — used for the "trusted by" tech/brand
 * row. Pure CSS animation (no scroll-trigger involved on purpose — a
 * marquee should always be moving, not tied to scroll position).
 */
export default function Marquee({ items, speed = 28 }) {
  return (
    <div className="marquee">
      <div className="marquee__track" style={{ animationDuration: `${speed}s` }}>
        {[...items, ...items].map((item, i) => (
          <span className="marquee__item" key={`${item}-${i}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
