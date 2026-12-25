"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

type Row = { slug: string; name: string; count: number; of: number };
const W = 1200, H = 630;
const skin: Record<string, [bg: string, bg2: string, ink: string]> = {
  "ao-den": ["#3a2f29", "#101115", "#ffffff"], "kaito-kid": ["#3551a0", "#0a1230", "#ffffff"], "tham-tu-nhi": ["#fbf5e1", "#f4dc9c", "#22324d"],
  "hattori-heiji": ["#c9551c", "#8f2f08", "#ffffff"], "shinichi-ran": ["#f7dfd2", "#d98b92", "#4a1826"], "haibara-ai": ["#75668a", "#2c2440", "#ffffff"],
};

function draw(c: HTMLCanvasElement, name: string, p: { seen: number; total: number; rank: string; rows: Row[] }) {
  const g = c.getContext("2d");
  if (!g) return;
  const base = getComputedStyle(document.body).fontFamily;
  const text = (s: string, x: number, y: number, size: number, weight: number, color: string, max?: number) => {
    let z = size;
    do g.font = `${weight} ${z}px ${base}`; while (max && g.measureText(s).width > max && (z -= 2) > 14);
    g.fillStyle = color; g.fillText(s, x, y);
    return g.measureText(s).width;
  };
  g.fillStyle = "#0d0e12"; g.fillRect(0, 0, W, H);
  text(site.name, 56, 84, 30, 800, "#e9c46a");
  text(name.trim() || "Sổ thám tử của tôi", 56, 166, 58, 800, "#ffffff", 760);
  text(p.rank, 56, 220, 32, 600, "#c9d0e0");
  g.textAlign = "right";
  const w = text(`/${p.total}`, W - 56, 176, 46, 800, "#a9afbd");
  text(String(p.seen), W - 56 - w, 176, 128, 800, "#ffffff");
  text("tập đã xem", W - 56, 220, 26, 600, "#c9d0e0");
  g.textAlign = "left";
  // Mỗi chuyên đề một cánh cửa như ở trang chủ, chấm sáng là tập đã xem
  const dw = W / p.rows.length, top = 268, dh = 306, pad = 22;
  p.rows.forEach((r, i) => {
    const [a, b, ink] = skin[r.slug] ?? skin["ao-den"], x = Math.round(i * dw), wide = Math.round((i + 1) * dw) - x;
    const f = g.createLinearGradient(0, top, 0, top + dh); f.addColorStop(0, a); f.addColorStop(1, b);
    g.fillStyle = f; g.fillRect(x, top, wide, dh);
    text(`${r.count}/${r.of}`, x + pad, top + 88, 60, 800, ink);
    for (let k = 0; k < r.of; k++) {
      g.beginPath(); g.arc(x + pad + 9 + k * (wide - pad * 2 - 18) / (r.of - 1 || 1), top + 132, 9, 0, Math.PI * 2);
      g.globalAlpha = k < r.count ? 1 : 0.55; g.strokeStyle = g.fillStyle = ink; g.lineWidth = 2.5;
      if (k < r.count) g.fill(); else g.stroke();
      g.globalAlpha = 1;
    }
    const [first, ...rest] = r.name.split(" "); // hai dòng như trên cánh cửa, tên dài vẫn đọc được
    text(first, x + pad, top + dh - 60, 26, 800, ink, wide - pad * 2);
    text(rest.join(" "), x + pad, top + dh - 28, 26, 800, ink, wide - pad * 2);
  });
  text(site.url.replace("https://", ""), 56, H - 20, 22, 600, "#a9afbd");
}

// Ảnh thành tích 1200x630, vẽ ngay trên máy người xem
export default function ShareCard(p: { seen: number; total: number; rank: string; rows: Row[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [name, setName] = useState("");
  useEffect(() => {
    const run = () => canvas.current && draw(canvas.current, name, p);
    run();
    document.fonts.ready.then(run);
  });
  const blob = () => new Promise<Blob | null>((ok) => canvas.current!.toBlob(ok, "image/png"));
  const saveImage = async () => {
    const b = await blob();
    if (!b) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b); a.download = "loveconan-so-tham-tu.png"; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const share = async () => {
    const b = await blob(), file = b && new File([b], "loveconan-so-tham-tu.png", { type: "image/png" });
    if (file && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], title: site.name }); } catch {} }
    else await saveImage(); // máy tính không có bảng chia sẻ thì tải ảnh về
  };
  return (
    <section className="cb-card" aria-label="Ảnh thành tích">
      <canvas ref={canvas} width={W} height={H} role="img" aria-label={`Ảnh thành tích: ${p.rank}, đã xem ${p.seen} trên ${p.total} tập`} />
      <div>
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={32} placeholder="Tên bạn trên ảnh" aria-label="Tên bạn trên ảnh" autoComplete="nickname" />
        <button type="button" className="btn gold" onClick={saveImage}>Tải ảnh</button>
        <button type="button" className="btn ghost only-touch" onClick={share}>Chia sẻ</button>
      </div>
    </section>
  );
}
