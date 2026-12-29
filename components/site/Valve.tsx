/* The orange multiport valve that sits on top of our filter vessels, seen from above.
   The handle's angle comes from CSS (--aim beside the list, --turn on a phone):
   0 is to the right, positive is clockwise. */
export default function Valve() {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="78" fill="#141a1f" />
      {petals.map((a) => (
        <path key={a} d="M100 100 L86 34 A68 68 0 0 1 114 34 Z" fill="#f47b20" transform={`rotate(${a + 22.5} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="44" fill="#f47b20" />
      <g className="valve-handle">
        <path d="M92 84 H168 L198 100 L168 116 H92 Z" fill="#141a1f" />
        <circle cx="100" cy="100" r="28" fill="#141a1f" />
        <circle cx="100" cy="100" r="10" fill="#f2f5f5" />
      </g>
    </svg>
  );
}
