// Màn chờ của khung xem: mỗi chuyên đề một cảnh tự vẽ, khung 1600x900
import { ArtDefs, Glider, Icon, RedThread, Skyline, Stars, ThreadPin } from "@/components/art";

const envelope = (x: number, y: number, r: number) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x="-150" y="-100" width="300" height="200" fill="#5a1a2a" opacity=".22" transform="translate(8 14)" />
    <rect x="-150" y="-100" width="300" height="200" fill="#fffaf0" />
    <path d="M-150 -100L0 16 150 -100" fill="none" stroke="#d9b0a6" strokeWidth="5" />
    <circle r="20" cy="14" fill="#b3273f" />
  </g>
);

const scenes: Record<string, React.ReactNode> = {
  "ao-den": (
    <>
      <radialGradient id="ps-den" cx=".5" cy=".42" r=".75"><stop offset="0" stopColor="#5a4b3b" /><stop offset=".55" stopColor="#25201d" /><stop offset="1" stopColor="#0a0a0c" /></radialGradient>
      <rect width="1600" height="900" fill="url(#ps-den)" />
      {[[210, 190, -7], [1390, 230, 6], [250, 690, 5], [1360, 700, -5]].map(([x, y, r]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><rect x="-120" y="-90" width="240" height="190" fill="#000" opacity=".35" transform="translate(6 14)" /><rect x="-120" y="-90" width="240" height="190" fill="#d9cdb2" /><rect x="-104" y="-74" width="208" height="124" fill="#16171b" /></g>
      ))}
      <RedThread points={[[-20, 60], [210, 104], [1390, 144], [1620, 60]]} sag={60} />
      <RedThread points={[[-20, 820], [250, 604], [1360, 614], [1620, 780]]} sag={50} />
      {[[210, 104], [1390, 144], [250, 604], [1360, 614]].map(([x, y]) => <ThreadPin key={x} x={x} y={y} r={14} />)}
    </>
  ),
  "kaito-kid": (
    <>
      <rect width="1600" height="900" fill="url(#lc-night)" />
      <Stars w={1600} h={620} n={150} />
      <circle cx="800" cy="400" r="330" fill="#fff6c8" opacity=".1" />
      <circle cx="800" cy="400" r="260" fill="url(#lc-moon)" />
      <Glider x={1130} y={210} s={2.2} />
      <g transform="translate(0 600)"><Skyline w={1600} h={300} color="#0a1230" max={150} /></g>
    </>
  ),
  "tham-tu-nhi": (
    <>
      <rect width="1600" height="900" fill="#fbf5e1" /><rect width="1600" height="900" fill="url(#lc-grid)" />
      <path d="M-20 700q160-150 420-70t150 290H-20z" fill="#bfe0b0" /><path d="M1180 -20q-60 190 150 210t290 120V-20z" fill="#a8d8ea" />
      <path d="M150 180Q420 40 560 220T1120 620 1420 640" fill="none" stroke="#e2574c" strokeWidth="11" strokeDasharray="4 28" strokeLinecap="round" />
      <path d="M1410 600l76 76M1486 600l-76 76" stroke="#e2574c" strokeWidth="20" strokeLinecap="round" />
      <g transform="translate(150 640)"><Icon name="tent" size={150} color="#2f7d5f" width={3.4} /></g>
    </>
  ),
  "hattori-heiji": (
    <>
      <rect width="1600" height="900" fill="#b84a15" /><rect width="1600" height="900" fill="url(#lc-wave-o)" opacity=".45" />
      <path d="M0 0H1010L690 900H0z" fill="#16294f" /><path d="M0 0H1010L690 900H0z" fill="url(#lc-wave-b)" opacity=".6" />
      <path d="M1010 0L690 900" stroke="#fff6e2" strokeWidth="14" />
      <g className="kanji" fontSize="330" fill="#fff6e2" opacity=".3"><text x="150" y="560">東</text><text x="1120" y="560">西</text></g>
    </>
  ),
  "shinichi-ran": (
    <>
      <rect width="1600" height="900" fill="url(#lc-rose)" />
      <path d="M-20 520C160 420 180 260 300 250S560 640 800 600 1180 760 1300 640 1480 420 1620 470" fill="none" stroke="#b3273f" strokeWidth="6" />
      {envelope(300, 236, -9)}{envelope(1300, 626, 8)}
    </>
  ),
};

export default function Poster({ theme }: { theme: string }) {
  return (
    <>
      <ArtDefs />
      <svg className="w-scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{scenes[theme]}</svg>
    </>
  );
}
