// A lightweight stand-in for a club badge: a colored rounded square with
// the team's abbreviation. Color is derived from the abbreviation so each
// club gets a stable, distinct crest without needing image assets.

const palette = [
  "#e11d48",
  "#2563eb",
  "#16a34a",
  "#d97706",
  "#7c3aed",
  "#0891b2",
  "#db2777",
  "#f4f6e5",
  "#ca8a04",
  "#059669",
];

function colorFor(abbr) {
  const sum = abbr.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return palette[sum % palette.length];
}

export default function Crest({ abbr, size = 40 }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-lg font-display font-extrabold text-white shrink-0"
      style={{
        background: colorFor(abbr),
        width: size,
        height: size,
        fontSize: size * 0.32,
      }}
      aria-hidden="true"
    >
      {abbr}
    </span>
  );
}