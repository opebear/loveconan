"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { play } from "@/components/sound";
import "./PersonCard.css";

type Props = { name: string; alias: string; role: string; blurb: string; color: string; art?: string; frame?: boolean; photo?: string; focus?: string; credit?: string; links: { href: string; text: string }[] };

// Thẻ nhân vật: mặt trước là hình, bấm để lật sang mặt sau đọc thông tin. "frame": ảnh nằm trong khung 3:4, chân ảnh tối dần vào dải tên; thiếu ảnh hoặc ảnh lỗi thì hiện khung chờ
export default function PersonCard({ name, alias, role, blurb, color, art = "", frame, photo, focus = "50% 0%", credit, links }: Props) {
  const [open, setOpen] = useState(false);
  const [broken, setBroken] = useState(false); // tệp ảnh hỏng hoặc mất thì quay về khung chờ
  const front = useRef<HTMLButtonElement>(null), back = useRef<HTMLButtonElement>(null);
  const flip = (to: boolean) => {
    setOpen(to);
    play("rustle");
    requestAnimationFrame(() => (to ? back : front).current?.focus({ preventScroll: true })); // người dùng bàn phím đi theo mặt đang ngửa
  };
  return (
    <li className={`pc${frame ? " pc-framed" : ""}${open ? " open" : ""}`} style={{ "--c": color } as React.CSSProperties} onKeyDown={(e) => { if (e.key === "Escape" && open) flip(false); }}>
      <div className="pc-inner">
        <button ref={front} type="button" className="pc-face pc-front" onClick={() => flip(true)} aria-expanded={open} aria-label={`${name}. Bấm để lật thẻ`} inert={open}>
          {/* eslint-disable-next-line @next/next/no-img-element -- trang xuất tĩnh, không có máy chủ thu nhỏ ảnh */}
          {photo && !broken ? <img className="pc-art" src={photo} alt={name} loading="lazy" style={{ objectPosition: focus }} onError={() => setBroken(true)}
            ref={(el) => { if (el?.complete && el.naturalWidth === 0 && el.currentSrc) setBroken(true); }} />
            : frame ? <span className="pc-art pc-wait" aria-hidden="true"><b>{name}</b><small>Chưa có ảnh</small></span>
            : <span className="pc-art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />}
          <span className="pc-name"><b>{name}</b><small>{role}</small></span>
        </button>
        <div className="pc-face pc-back" inert={!open} onClick={(e) => { if (!(e.target as Element).closest("a, button")) flip(false); }}>
          <h3>{name}</h3>
          {alias && <p className="pc-alias">{alias}</p>}
          <p className="pc-role">{role}</p>
          <p>{blurb}</p>
          {photo && !broken && credit && <p className="pc-credit">Ảnh: {credit}</p>}
          {links.length > 0 && <p className="pc-links">{links.map((l) => <Link key={l.href} href={l.href}>{l.text}</Link>)}</p>}
          <button ref={back} type="button" className="pc-turn" onClick={() => flip(false)}>Lật lại</button>
        </div>
      </div>
    </li>
  );
}
