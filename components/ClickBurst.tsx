"use client";
import { useEffect } from "react";

// Hai kiểu kính lúp: vàng và ngả đỏ
const icons = [
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSc2NCcgaGVpZ2h0PSc2NCcgdmlld0JveD0nMCAwIDY0IDY0Jz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9J2JyJyB4MT0nMCcgeTE9JzAnIHgyPScxJyB5Mj0nMSc+PHN0b3Agb2Zmc2V0PScwJyBzdG9wLWNvbG9yPScjZmZmNGM0Jy8+PHN0b3Agb2Zmc2V0PScuNDUnIHN0b3AtY29sb3I9JyNkNGE0MzcnLz48c3RvcCBvZmZzZXQ9JzEnIHN0b3AtY29sb3I9JyM2YjQ3MTAnLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0nZWInIHgxPScwJyB5MT0nMCcgeDI9JzEnIHkyPScxJz48c3RvcCBvZmZzZXQ9JzAnIHN0b3AtY29sb3I9JyM1YTQwMzAnLz48c3RvcCBvZmZzZXQ9JzEnIHN0b3AtY29sb3I9JyMxMjBiMDYnLz48L2xpbmVhckdyYWRpZW50PjxyYWRpYWxHcmFkaWVudCBpZD0nZ2wnIGN4PScuMzUnIGN5PScuMycgcj0nLjgnPjxzdG9wIG9mZnNldD0nMCcgc3RvcC1jb2xvcj0nI2ZmZmZmZicgc3RvcC1vcGFjaXR5PScuNTUnLz48c3RvcCBvZmZzZXQ9JzEnIHN0b3AtY29sb3I9JyNmZmZmZmYnIHN0b3Atb3BhY2l0eT0nLjA4Jy8+PC9yYWRpYWxHcmFkaWVudD48L2RlZnM+PHBhdGggZD0nTTM3IDM3TDU4IDU4JyBzdHJva2U9JyMxMjBhMDInIHN0cm9rZS13aWR0aD0nMTEnIHN0cm9rZS1saW5lY2FwPSdyb3VuZCcvPjxwYXRoIGQ9J00zNyAzN0w1OCA1OCcgc3Ryb2tlPSd1cmwoI2ViKScgc3Ryb2tlLXdpZHRoPSc4JyBzdHJva2UtbGluZWNhcD0ncm91bmQnLz48cGF0aCBkPSdNNDAgMzZMNTkgNTUnIHN0cm9rZT0nIzhhNmE0YScgc3Ryb2tlLXdpZHRoPScxLjUnIHN0cm9rZS1saW5lY2FwPSdyb3VuZCcgb3BhY2l0eT0nLjcnLz48cGF0aCBkPSdNMzMgMzNMNDAgNDAnIHN0cm9rZT0nIzEyMGEwMicgc3Ryb2tlLXdpZHRoPScxMScgc3Ryb2tlLWxpbmVjYXA9J3JvdW5kJy8+PHBhdGggZD0nTTMzIDMzTDQwIDQwJyBzdHJva2U9J3VybCgjYnIpJyBzdHJva2Utd2lkdGg9JzgnIHN0cm9rZS1saW5lY2FwPSdyb3VuZCcvPjxjaXJjbGUgY3g9JzI0JyBjeT0nMjQnIHI9JzE4JyBmaWxsPSdub25lJyBzdHJva2U9JyMxMjBhMDInIHN0cm9rZS13aWR0aD0nOScvPjxjaXJjbGUgY3g9JzI0JyBjeT0nMjQnIHI9JzE4JyBmaWxsPSdub25lJyBzdHJva2U9J3VybCgjYnIpJyBzdHJva2Utd2lkdGg9JzYnLz48Y2lyY2xlIGN4PScyNCcgY3k9JzI0JyByPScxNC41JyBmaWxsPSd1cmwoI2dsKScgc3Ryb2tlPScjM2EyNjA4JyBzdHJva2Utd2lkdGg9JzEuMicvPjxwYXRoIGQ9J00yNCA1LjR2My4yJyBzdHJva2U9JyMyYjFhMDQnIHN0cm9rZS13aWR0aD0nMS43JyB0cmFuc2Zvcm09J3JvdGF0ZSgwIDI0IDI0KScvPjxwYXRoIGQ9J00yNCA1LjR2My4yJyBzdHJva2U9JyMyYjFhMDQnIHN0cm9rZS13aWR0aD0nMS43JyB0cmFuc2Zvcm09J3JvdGF0ZSgzMCAyNCAyNCknLz48cGF0aCBkPSdNMjQgNS40djMuMicgc3Ryb2tlPScjMmIxYTA0JyBzdHJva2Utd2lkdGg9JzEuNycgdHJhbnNmb3JtPSdyb3RhdGUoNjAgMjQgMjQpJy8+PHBhdGggZD0nTTI0IDUuNHYzLjInIHN0cm9rZT0nIzJiMWEwNCcgc3Ryb2tlLXdpZHRoPScxLjcnIHRyYW5zZm9ybT0ncm90YXRlKDkwIDI0IDI0KScvPjxwYXRoIGQ9J00yNCA1LjR2My4yJyBzdHJva2U9JyMyYjFhMDQnIHN0cm9rZS13aWR0aD0nMS43JyB0cmFuc2Zvcm09J3JvdGF0ZSgxMjAgMjQgMjQpJy8+PHBhdGggZD0nTTI0IDUuNHYzLjInIHN0cm9rZT0nIzJiMWEwNCcgc3Ryb2tlLXdpZHRoPScxLjcnIHRyYW5zZm9ybT0ncm90YXRlKDE1MCAyNCAyNCknLz48cGF0aCBkPSdNMjQgNS40djMuMicgc3Ryb2tlPScjMmIxYTA0JyBzdHJva2Utd2lkdGg9JzEuNycgdHJhbnNmb3JtPSdyb3RhdGUoMTgwIDI0IDI0KScvPjxwYXRoIGQ9J00yNCA1LjR2My4yJyBzdHJva2U9JyMyYjFhMDQnIHN0cm9rZS13aWR0aD0nMS43JyB0cmFuc2Zvcm09J3JvdGF0ZSgyMTAgMjQgMjQpJy8+PHBhdGggZD0nTTI0IDUuNHYzLjInIHN0cm9rZT0nIzJiMWEwNCcgc3Ryb2tlLXdpZHRoPScxLjcnIHRyYW5zZm9ybT0ncm90YXRlKDI0MCAyNCAyNCknLz48cGF0aCBkPSdNMjQgNS40djMuMicgc3Ryb2tlPScjMmIxYTA0JyBzdHJva2Utd2lkdGg9JzEuNycgdHJhbnNmb3JtPSdyb3RhdGUoMjcwIDI0IDI0KScvPjxwYXRoIGQ9J00yNCA1LjR2My4yJyBzdHJva2U9JyMyYjFhMDQnIHN0cm9rZS13aWR0aD0nMS43JyB0cmFuc2Zvcm09J3JvdGF0ZSgzMDAgMjQgMjQpJy8+PHBhdGggZD0nTTI0IDUuNHYzLjInIHN0cm9rZT0nIzJiMWEwNCcgc3Ryb2tlLXdpZHRoPScxLjcnIHRyYW5zZm9ybT0ncm90YXRlKDMzMCAyNCAyNCknLz48cGF0aCBkPSdNMTMgMjBhMTIgMTIgMCAwIDEgOS04JyBzdHJva2U9JyNmZmYnIHN0cm9rZS13aWR0aD0nMi42JyBzdHJva2UtbGluZWNhcD0ncm91bmQnIGZpbGw9J25vbmUnIG9wYWNpdHk9Jy45Jy8+PC9zdmc+",
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSc2NCcgaGVpZ2h0PSc2NCcgdmlld0JveD0nMCAwIDY0IDY0Jz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9J2JyJyB4MT0nMCcgeTE9JzAnIHgyPScxJyB5Mj0nMSc+PHN0b3Agb2Zmc2V0PScwJyBzdG9wLWNvbG9yPScjZmZmNGM0Jy8+PHN0b3Agb2Zmc2V0PScuNDUnIHN0b3AtY29sb3I9JyNkNGE0MzcnLz48c3RvcCBvZmZzZXQ9JzEnIHN0b3AtY29sb3I9JyM2YjQ3MTAnLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0nZWInIHgxPScwJyB5MT0nMCcgeDI9JzEnIHkyPScxJz48c3RvcCBvZmZzZXQ9JzAnIHN0b3AtY29sb3I9JyM1YTQwMzAnLz48c3RvcCBvZmZzZXQ9JzEnIHN0b3AtY29sb3I9JyMxMjBiMDYnLz48L2xpbmVhckdyYWRpZW50PjxyYWRpYWxHcmFkaWVudCBpZD0nZ2wnIGN4PScuMzUnIGN5PScuMycgcj0nLjgnPjxzdG9wIG9mZnNldD0nMCcgc3RvcC1jb2xvcj0nI2ZmM2I0ZScgc3RvcC1vcGFjaXR5PScuNTUnLz48c3RvcCBvZmZzZXQ9JzEnIHN0b3AtY29sb3I9JyNmZjNiNGUnIHN0b3Atb3BhY2l0eT0nLjA4Jy8+PC9yYWRpYWxHcmFkaWVudD48L2RlZnM+PHBhdGggZD0nTTM3IDM3TDU4IDU4JyBzdHJva2U9JyMxMjBhMDInIHN0cm9rZS13aWR0aD0nMTEnIHN0cm9rZS1saW5lY2FwPSdyb3VuZCcvPjxwYXRoIGQ9J00zNyAzN0w1OCA1OCcgc3Ryb2tlPSd1cmwoI2ViKScgc3Ryb2tlLXdpZHRoPSc4JyBzdHJva2UtbGluZWNhcD0ncm91bmQnLz48cGF0aCBkPSdNNDAgMzZMNTkgNTUnIHN0cm9rZT0nIzhhNmE0YScgc3Ryb2tlLXdpZHRoPScxLjUnIHN0cm9rZS1saW5lY2FwPSdyb3VuZCcgb3BhY2l0eT0nLjcnLz48cGF0aCBkPSdNMzMgMzNMNDAgNDAnIHN0cm9rZT0nIzEyMGEwMicgc3Ryb2tlLXdpZHRoPScxMScgc3Ryb2tlLWxpbmVjYXA9J3JvdW5kJy8+PHBhdGggZD0nTTMzIDMzTDQwIDQwJyBzdHJva2U9J3VybCgjYnIpJyBzdHJva2Utd2lkdGg9JzgnIHN0cm9rZS1saW5lY2FwPSdyb3VuZCcvPjxjaXJjbGUgY3g9JzI0JyBjeT0nMjQnIHI9JzE4JyBmaWxsPSdub25lJyBzdHJva2U9JyMxMjBhMDInIHN0cm9rZS13aWR0aD0nOScvPjxjaXJjbGUgY3g9JzI0JyBjeT0nMjQnIHI9JzE4JyBmaWxsPSdub25lJyBzdHJva2U9J3VybCgjYnIpJyBzdHJva2Utd2lkdGg9JzYnLz48Y2lyY2xlIGN4PScyNCcgY3k9JzI0JyByPScxNC41JyBmaWxsPSd1cmwoI2dsKScgc3Ryb2tlPScjM2EyNjA4JyBzdHJva2Utd2lkdGg9JzEuMicvPjxwYXRoIGQ9J00yNCA1LjR2My4yJyBzdHJva2U9JyMyYjFhMDQnIHN0cm9rZS13aWR0aD0nMS43JyB0cmFuc2Zvcm09J3JvdGF0ZSgwIDI0IDI0KScvPjxwYXRoIGQ9J00yNCA1LjR2My4yJyBzdHJva2U9JyMyYjFhMDQnIHN0cm9rZS13aWR0aD0nMS43JyB0cmFuc2Zvcm09J3JvdGF0ZSgzMCAyNCAyNCknLz48cGF0aCBkPSdNMjQgNS40djMuMicgc3Ryb2tlPScjMmIxYTA0JyBzdHJva2Utd2lkdGg9JzEuNycgdHJhbnNmb3JtPSdyb3RhdGUoNjAgMjQgMjQpJy8+PHBhdGggZD0nTTI0IDUuNHYzLjInIHN0cm9rZT0nIzJiMWEwNCcgc3Ryb2tlLXdpZHRoPScxLjcnIHRyYW5zZm9ybT0ncm90YXRlKDkwIDI0IDI0KScvPjxwYXRoIGQ9J00yNCA1LjR2My4yJyBzdHJva2U9JyMyYjFhMDQnIHN0cm9rZS13aWR0aD0nMS43JyB0cmFuc2Zvcm09J3JvdGF0ZSgxMjAgMjQgMjQpJy8+PHBhdGggZD0nTTI0IDUuNHYzLjInIHN0cm9rZT0nIzJiMWEwNCcgc3Ryb2tlLXdpZHRoPScxLjcnIHRyYW5zZm9ybT0ncm90YXRlKDE1MCAyNCAyNCknLz48cGF0aCBkPSdNMjQgNS40djMuMicgc3Ryb2tlPScjMmIxYTA0JyBzdHJva2Utd2lkdGg9JzEuNycgdHJhbnNmb3JtPSdyb3RhdGUoMTgwIDI0IDI0KScvPjxwYXRoIGQ9J00yNCA1LjR2My4yJyBzdHJva2U9JyMyYjFhMDQnIHN0cm9rZS13aWR0aD0nMS43JyB0cmFuc2Zvcm09J3JvdGF0ZSgyMTAgMjQgMjQpJy8+PHBhdGggZD0nTTI0IDUuNHYzLjInIHN0cm9rZT0nIzJiMWEwNCcgc3Ryb2tlLXdpZHRoPScxLjcnIHRyYW5zZm9ybT0ncm90YXRlKDI0MCAyNCAyNCknLz48cGF0aCBkPSdNMjQgNS40djMuMicgc3Ryb2tlPScjMmIxYTA0JyBzdHJva2Utd2lkdGg9JzEuNycgdHJhbnNmb3JtPSdyb3RhdGUoMjcwIDI0IDI0KScvPjxwYXRoIGQ9J00yNCA1LjR2My4yJyBzdHJva2U9JyMyYjFhMDQnIHN0cm9rZS13aWR0aD0nMS43JyB0cmFuc2Zvcm09J3JvdGF0ZSgzMDAgMjQgMjQpJy8+PHBhdGggZD0nTTI0IDUuNHYzLjInIHN0cm9rZT0nIzJiMWEwNCcgc3Ryb2tlLXdpZHRoPScxLjcnIHRyYW5zZm9ybT0ncm90YXRlKDMzMCAyNCAyNCknLz48cGF0aCBkPSdNMTMgMjBhMTIgMTIgMCAwIDEgOS04JyBzdHJva2U9JyNmZmYnIHN0cm9rZS13aWR0aD0nMi42JyBzdHJva2UtbGluZWNhcD0ncm91bmQnIGZpbGw9J25vbmUnIG9wYWNpdHk9Jy45Jy8+PGNpcmNsZSBjeD0nMzgnIGN5PSczOCcgcj0nMycgZmlsbD0nI2ZmM2I0ZScgc3Ryb2tlPScjMTIwYTAyJyBzdHJva2Utd2lkdGg9JzEuMicvPjwvc3ZnPg==",
];

// Mỗi lần bấm chuột: nổ ngẫu nhiên 3–7 kính lúp như pháo hoa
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

      const count = 3 + Math.floor(Math.random() * 5);
      for (let i = 0; i < count; i++) {
        const size = 22 + Math.random() * 18;
        const img = document.createElement("img");
        img.src = icons[Math.random() < 0.75 ? 0 : 1];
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
