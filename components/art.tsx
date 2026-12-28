// Hình nền vẽ bằng SVG cho các chuyên đề. Số ngẫu nhiên có hạt cố định để máy chủ và trình duyệt vẽ giống nhau.

const rng = (seed: number) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const r1 = (n: number) => Math.round(n * 10) / 10;

// Biểu tượng tự vẽ, khung 62x62 (không dùng hình nhân vật chính thức)
export const ICON: Record<string, string> = {
  rail: '<path d="M4 40Q16 4 28 26T58 20M4 48Q16 12 28 34T58 28M10 34v22M22 22v34M36 34v22M50 30v26"/>',
  gem: '<path d="M14 12h34l11 15-28 28L3 27zM3 27h56M22 27l9 28 9-28-9-15z"/>',
  lens: '<circle cx="26" cy="26" r="17"/><path d="M39 39l17 17"/>',
  moon: '<path d="M42 8A25 25 0 1 0 54 44 22 22 0 0 1 42 8z"/>',
  frame: '<rect x="7" y="9" width="48" height="42"/><rect x="15" y="17" width="32" height="26"/>',
  wand: '<path d="M8 54L42 20M46 6v12M40 12h12M56 24v8M52 28h8"/>',
  vault: '<rect x="7" y="8" width="48" height="44" rx="3"/><circle cx="31" cy="30" r="12"/><path d="M31 12v36M13 30h36"/>',
  tent: '<path d="M31 8L5 52h52zM31 24L21 52h20z"/>',
  pill: '<g transform="rotate(-35 31 31)"><rect x="8" y="20" width="46" height="22" rx="11"/><path d="M31 20v22"/></g>',
  car: '<path d="M6 40h50v-9l-12-3-8-11H20l-7 11-7 3zM13 28h30"/><circle cx="17" cy="42" r="6"/><circle cx="45" cy="42" r="6"/>',
  mask: '<path d="M6 20q25-9 50 0 0 24-15 24-7 0-10-9-3 9-10 9Q6 44 6 20z"/><path d="M15 27q6-4 11 2M47 27q-6-4-11 2"/>',
  aim: '<circle cx="31" cy="31" r="19"/><circle cx="31" cy="31" r="8"/><path d="M31 4v16M31 42v16M4 31h16M42 31h16"/>',
  duel: '<path d="M12 8l38 44M50 8L12 52M8 42l12 13M54 42L42 55"/>',
  map: '<path d="M5 14l17-6 18 6 17-6v40l-17 6-18-6-17 6zM22 8v40M40 14v40"/>',
  flag: '<path d="M14 56V8M14 10h38l-9 11 9 11H14"/>',
  bolt: '<path d="M36 4L12 36h16l-4 24 26-34H34z"/>',
  chest: '<path d="M7 28q0-16 14-16h20q14 0 14 16v24H7zM7 28h48M26 24h10v12H26z"/>',
  house: '<path d="M6 30L31 8l25 22M13 26v28h36V26M26 54V38h10v16"/>',
  bell: '<path d="M12 44q7-5 7-18a12 12 0 0 1 24 0q0 13 7 18zM26 50q5 6 10 0"/>',
  clock: '<circle cx="31" cy="31" r="22"/><path d="M31 16v16l10 7"/>',
  leaf: '<path d="M31 58V30M31 6l6 12 11-4-3 12 12 5-12 8 3 8-17-5-17 5 3-8-12-8 12-5-3-12 11 4z"/>',
  city: '<path d="M6 56V30h12v26M18 56V12h14v44M32 56V24h12v32M44 56V36h12v20M25 12V4"/>',
  door: '<rect x="15" y="6" width="32" height="50"/><circle cx="39" cy="32" r="2.5"/><path d="M6 56h50"/>',
  bus: '<rect x="6" y="12" width="50" height="34" rx="5"/><path d="M6 30h50M23 12v18M39 12v18"/><circle cx="18" cy="48" r="5"/><circle cx="44" cy="48" r="5"/>',
  train: '<path d="M14 8h34q5 0 5 6v26q0 7-7 7H16q-7 0-7-7V14q0-6 5-6zM9 28h44M31 8v20M18 47l-7 9M44 47l7 9M18 38h4M40 38h4"/>',
  note: '<circle cx="17" cy="47" r="8"/><circle cx="45" cy="41" r="8"/><path d="M25 47V14l28-6v33M25 24l28-6"/>',
};

export function Icon({ name, size = 48, color = "currentColor", width = 3 }: { name: string; size?: number; color?: string; width?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 62 62" fill="none" stroke={color} strokeWidth={width}
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICON[name] ?? "" }} />
  );
}

// Một lần cho mỗi trang: màu chuyển, hoa văn dùng chung
export function ArtDefs() {
  const wave = (id: string, c: string) => (
    <pattern id={id} width="60" height="30" patternUnits="userSpaceOnUse">
      <g fill="none" stroke={c} strokeWidth="1.6">
        {[[0, 30], [60, 30], [30, 15], [30, 45], [0, 0], [60, 0]].flatMap(([x, y]) => [28, 19, 10].map((r) => <circle key={`${x}-${y}-${r}`} cx={x} cy={y} r={r} />))}
      </g>
    </pattern>
  );
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <radialGradient id="lc-moon" cx=".42" cy=".38"><stop offset="0" stopColor="#fffdf0" /><stop offset=".75" stopColor="#f1e8c0" /><stop offset="1" stopColor="#d8cb98" /></radialGradient>
        <linearGradient id="lc-night" x2="0" y2="1"><stop stopColor="#0a1230" /><stop offset="1" stopColor="#3551a0" /></linearGradient>
        <linearGradient id="lc-rose" x2="0" y2="1"><stop stopColor="#f7dfd2" /><stop offset="1" stopColor="#d98b92" /></linearGradient>
        <linearGradient id="lc-dusk" x2="0" y2="1"><stop stopColor="#2c2440" /><stop offset=".55" stopColor="#574a6e" /><stop offset="1" stopColor="#a48fa6" /></linearGradient>
        <pattern id="lc-grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="#a9c8dc" strokeWidth="1.1" /></pattern>
        {wave("lc-wave-o", "#e88a4a")}
        {wave("lc-wave-b", "#3b568c")}
      </defs>
    </svg>
  );
}

export function Stars({ w, h, n, seed = 23, skip }: { w: number; h: number; n: number; seed?: number; skip?: (x: number, y: number) => boolean }) {
  const r = rng(seed);
  const out = [];
  for (let i = 0; i < n; i++) {
    const x = r1(r() * w), y = r1(r() * h), rad = r1(0.6 + r() * 1.3), op = r1(0.3 + r() * 0.6);
    if (skip?.(x, y)) continue;
    out.push(<circle key={i} cx={x} cy={y} r={rad} fill="#fff" opacity={op} />);
  }
  return <g>{out}</g>;
}

// Dãy nhà, đáy ở y = h, cửa sổ sáng rải ngẫu nhiên
export function Skyline({ w, h, color, lit = "#ffd98a", max = 200, seed = 11 }: { w: number; h: number; color: string; lit?: string; max?: number; seed?: number }) {
  const r = rng(seed);
  const out = [];
  let x = -10, k = 0;
  while (x < w) {
    const bw = r1(44 + r() * 70), bh = r1(60 + r() * max);
    out.push(<rect key={k++} x={x} y={r1(h - bh)} width={bw} height={bh} fill={color} />);
    for (let i = 8; i < bw - 10; i += 14)
      for (let j = 12; j < bh - 12; j += 19)
        if (r() < 0.2) out.push(<rect key={k++} x={r1(x + i)} y={r1(h - bh + j)} width="5" height="8" fill={lit} opacity={r1(0.35 + r() * 0.6)} />);
    x = r1(x + bw + 2);
  }
  return <g>{out}</g>;
}

export function Glider({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(-12)`}>
      <path d="M0 0L-60 22 -8 12 0 34 8 12 60 22z" fill="#fff" stroke="#14203f" strokeWidth="1" />
      <path d="M0 0L-8 12 0 34 8 12z" fill="#b9c6ea" />
    </g>
  );
}

export function ThreadPin({ x, y, r = 11 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <ellipse cx={x + 5} cy={y + 8} rx={r} ry={r * 0.8} fill="#000" opacity=".45" />
      <circle cx={x} cy={y} r={r} fill="#c4101f" />
      <circle cx={x - 3} cy={y - 4} r={r * 0.3} fill="#fff" opacity=".85" />
    </g>
  );
}

export function RedThread({ points, sag = 26 }: { points: number[][]; sag?: number }) {
  return (
    <g fill="none">
      {points.slice(1).map((b, i) => {
        const a = points[i];
        const d = `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag} ${b[0]} ${b[1]}`;
        return (
          <g key={i}>
            <path d={d} transform="translate(3 8)" stroke="#000" strokeWidth="4" opacity=".35" />
            <path d={d} stroke="#d3202e" strokeWidth="3.4" />
          </g>
        );
      })}
    </g>
  );
}
