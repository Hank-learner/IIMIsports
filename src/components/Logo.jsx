// Inline brand mark — a segmented-circle motif (an original nod to the
// IIM Indore four-segment logo concept) rendered in the multi-color
// sports palette. Scales via the className (set height/width).

export default function Logo({ className = "h-9 w-9" }) {
  return (
    <svg
      viewBox="0 0 512 512"
      className={className}
      role="img"
      aria-label="IIM Indore Sports"
    >
      <rect width="512" height="512" rx="112" fill="#0a2472" />

      <g fill="none" strokeWidth="38" strokeLinecap="round">
        <path
          d="M256 108 a148 148 0 0 1 148 148"
          stroke="#f5b301"
        />

        <path
          d="M404 256 a148 148 0 0 1 -148 148"
          stroke="#ec4899"
        />

        <path
          d="M256 404 a148 148 0 0 1 -148 -148"
          stroke="#0ea5a5"
        />
      </g>

      <circle
        cx="256"
        cy="256"
        r="62"
        fill="#ffffff"
      />

      <text
        x="256"
        y="286"
        textAnchor="middle"
        fontFamily="Archivo, Arial, sans-serif"
        fontWeight="800"
        fontSize="82"
        fill="#0a2472"
      >
        II
      </text>
    </svg>
  );
}