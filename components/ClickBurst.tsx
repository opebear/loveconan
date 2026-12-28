"use client";
import { useEffect } from "react";
import red from "@/art/con-tro/do.svg";
import gold from "@/art/con-tro/vang.svg";

// Dùng chung hình với con trỏ chuột (app/globals.css): kính lúp vàng, và kính ngả đỏ khi trỏ vào chỗ bấm được
const clickable = "a, button, summary, label, select, [role=button]";

// Mỗi lần bấm chuột: nổ ngẫu nhiên 3–7 kính lúp như pháo hoa, đúng chiếc kính đang làm con trỏ
export default function ClickBurst() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      // Tia chớp nhỏ ngay chỗ nổ
      const flash = document.createElement("div");
      flash.style.cssText = `position:fixed;z-index:99998;pointer-events:none;width:70px;height:70px;border-radius:50%;left:${e.clientX - 35}px;top:${e.clientY - 35}px;background:radial-gradient(circle,#ffd98a40,#ffcf5a1a 45%,#0000 70%);`;
      document.body.append(flash);
      flash.animate([{ transform: "scale(.2)", opacity: 1 }, { transform: "scale(1.7)", opacity: 0 }], { duration: 380, easing: "ease-out" }).onfinish = () => flash.remove();

      const { src } = (e.target as Element | null)?.closest?.(clickable) ? red : gold;
      const count = 3 + Math.floor(Math.random() * 5);
      for (let i = 0; i < count; i++) {
        const size = 22 + Math.random() * 18;
        const img = document.createElement("img");
        img.src = src;
        img.alt = "";
        img.className = "burst";
        img.style.cssText = `position:fixed;z-index:99999;pointer-events:none;width:${size}px;height:${size}px;left:${e.clientX - size / 2}px;top:${e.clientY - size / 2}px;`;
        document.body.append(img);

        // Vật lý như pháo hoa: bắn ra rất nhanh, bị cản dần, trọng lực kéo rơi cong, mờ dần khi rơi
        const ang = (Math.PI * 2 * (i + Math.random() * 0.6)) / count + Math.random() * 0.4;
        const speed = 300 + Math.random() * 220, drag = 3, gravity = 340;
        const vx = Math.cos(ang) * speed, vy = Math.sin(ang) * speed - 60;
        const spin = (Math.random() - 0.5) * 900, steps = 16;
        const frames: Keyframe[] = [];
        for (let k = 0; k <= steps; k++) {
          const t = k / steps, travel = (1 - Math.exp(-drag * t)) / drag;
          const x = vx * travel, y = vy * travel + 0.5 * gravity * t * t;
          const scale = t < 0.07 ? 0.25 + (t / 0.07) * 0.9 : 1.15 - (t - 0.07) * 0.45;
          const opacity = t < 0.5 ? 1 : Math.pow(1 - (t - 0.5) / 0.5, 1.3);
          frames.push({ transform: `translate(${x}px,${y}px) scale(${scale}) rotate(${spin * t}deg)`, opacity, offset: t });
        }
        img.animate(frames, { duration: 1500 + Math.random() * 500, easing: "linear" }).onfinish = () => img.remove();
      }
    };
    document.addEventListener("pointerdown", onDown, true);
    return () => document.removeEventListener("pointerdown", onDown, true);
  }, []);
  return null;
}
