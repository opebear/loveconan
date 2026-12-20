// Ghim bi thủy tinh đỏ, tâm tại (x, y)
export function PinDefs() {
  return (
    <defs>
      <radialGradient id="glass" cx=".35" cy=".3" r=".75">
        <stop offset="0" stopColor="#ffd0d0" />
        <stop offset=".35" stopColor="#e3202f" />
        <stop offset=".8" stopColor="#8d0612" />
        <stop offset="1" stopColor="#d8404c" />
      </radialGradient>
      <filter id="threadBlur"><feGaussianBlur stdDeviation="2.5" /></filter>
    </defs>
  );
}

export function Pin({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="8" cy="11" rx="17" ry="13" fill="#000" opacity=".45" filter="url(#threadBlur)" />
      <circle r="17" fill="#8d0612" />
      <circle cx="-1" cy="-2" r="14" fill="url(#glass)" />
      <circle cx="-6" cy="-8" r="4" fill="#fff" opacity=".85" />
      <path d="M3 9q7 -2 8 -9" stroke="#ffb3b8" strokeWidth="2" fill="none" opacity=".7" />
    </g>
  );
}

export function Thread({ a, b, sag }: { a: number[]; b: number[]; sag: number }) {
  const d = `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag} ${b[0]} ${b[1]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} transform="translate(5 11)" stroke="#000" strokeWidth="4" opacity=".4" filter="url(#threadBlur)" />
      <path d={d} stroke="#7d0610" strokeWidth="5" />
      <path d={d} stroke="#d3202e" strokeWidth="3.6" />
      <path d={d} stroke="#ff9a9f" strokeWidth="1.1" transform="translate(0 -1.2)" />
    </g>
  );
}
