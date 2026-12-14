// Shared SVG patterns for the pencil-sketch style. Rendered once in the root layout,
// so any sketch SVG on any page can use fill="url(#sk-dots)" / "url(#sk-hatch)".
// Colours come from CSS variables, so the patterns follow the theme and palette.
export function SketchDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      className="pointer-events-none absolute h-0 w-0 overflow-hidden"
    >
      <defs>
        {/* Stipple: soft pencil shading for undersides, piers and shadows. */}
        <pattern
          id="sk-dots"
          width="3.4"
          height="3.4"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="0.9" cy="0.9" r="0.55" style={{ fill: "var(--sk-pencil)" }} />
          <circle
            cx="2.6"
            cy="2.6"
            r="0.45"
            style={{ fill: "var(--sk-pencil)", fillOpacity: 0.7 }}
          />
        </pattern>

        {/* Hatch: diagonal pencil strokes for land and contour fills. */}
        <pattern
          id="sk-hatch"
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(38)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="5"
            strokeWidth="0.8"
            style={{ stroke: "var(--sk-pencil)", strokeOpacity: 0.45 }}
          />
        </pattern>
      </defs>
    </svg>
  );
}
