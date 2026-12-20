"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { play } from "@/components/sound";

// Chuyển trang: màn hình tối nhẹ ở viền rồi sáng lại như màng chụp khép mở.
// Không chớp trắng toàn màn hình để dễ chịu khi xem ban đêm hoặc trên điện thoại.
export default function PageFlash() {
  const path = usePathname();
  const prev = useRef<string | null>(null);
  useEffect(() => {
    if (prev.current !== null && prev.current !== path && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const d = document.createElement("div");
      d.className = "pageflash";
      d.style.cssText = "position:fixed;inset:0;z-index:99998;pointer-events:none;background:radial-gradient(circle at 50% 45%,transparent 25%,#00000066 100%);";
      document.body.append(d);
      d.animate([{ opacity: 0 }, { opacity: 1, offset: 0.4 }, { opacity: 0 }], { duration: 520, easing: "ease-in-out" }).onfinish = () => d.remove();
      play("shutter");
    }
    prev.current = path;
  }, [path]);
  return null;
}
