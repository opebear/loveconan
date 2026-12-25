"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { Icon } from "@/components/art";
import InstallApp from "@/components/InstallApp";
import ShareCard from "@/components/ShareCard";
import { exportCode, importCode, useProgress } from "@/components/progress";
import { marks } from "@/components/KidGuess";
import { all } from "@/data/all";
import { cases } from "@/data/cases";
import { duration } from "@/data/episodes";
import "./Casebook.css";

const ranks: [number, string][] = [[36, "Thám tử lừng danh"], [20, "Thám tử có tiếng"], [12, "Thám tử học sinh"], [6, "Thám tử nghiệp dư"], [1, "Thám tử tập sự"], [0, "Người qua đường"]];
const things: Record<string, string> = { "ao-den": "hồ sơ đã mở", "kaito-kid": "lá thư đã đọc", "tham-tu-nhi": "huy hiệu đã dán", "hattori-heiji": "vé đã soát", "shinichi-ran": "bưu thiếp đã nhận", "haibara-ai": "ô cửa đã sáng" };

// Mang sổ sang máy khác bằng mã, không cần tài khoản
function Transfer() {
  const [msg, setMsg] = useState("");
  const [text, setText] = useState("");
  const out = useRef<HTMLTextAreaElement>(null);
  const [code, setCode] = useState("");
  const copy = async () => {
    const c = exportCode();
    setCode(c);
    try { await navigator.clipboard.writeText(c); setMsg("Đã sao chép mã. Sang máy kia, mở trang này rồi dán vào ô bên dưới."); }
    catch { setMsg("Trình duyệt không cho sao chép tự động. Hãy chép mã trong ô vừa hiện."); setTimeout(() => out.current?.select()); }
  };
  const paste = (e: React.FormEvent) => {
    e.preventDefault();
    const n = importCode(text);
    setMsg(n === null ? "Mã không đúng. Hãy chép lại nguyên vẹn, mã bắt đầu bằng LC1." : `Đã gộp sổ: thêm ${n} tập đã xem. Những gì có sẵn trên máy này vẫn giữ nguyên.`);
    if (n !== null) setText("");
  };
  return (
    <section className="cb-move" aria-labelledby="cb-move">
      <h2 id="cb-move">Mang sổ sang máy khác</h2>
      <p>Sổ chỉ nằm trên trình duyệt này. Lấy mã ở máy cũ, dán vào máy mới là đủ.</p>
      <button type="button" className="btn gold" onClick={copy}>Sao chép mã sổ</button>
      {code && <textarea ref={out} readOnly rows={3} value={code} aria-label="Mã sổ của bạn" onFocus={(e) => e.target.select()} />}
      <form onSubmit={paste}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Dán mã từ máy cũ" aria-label="Mã từ máy cũ" autoComplete="off" spellCheck={false} />
        <button type="submit" className="btn ghost" disabled={!text.trim()}>Gộp vào sổ này</button>
      </form>
      {msg && <p role="status" className="cb-msg">{msg}</p>}
    </section>
  );
}

// Sổ thám tử: gom hồ sơ, thư, huy hiệu, vé, bưu thiếp, ô cửa của mọi chuyên đề
export default function Casebook() {
  const { watched, votes, guesses } = useProgress();
  const seen = all.filter((e) => watched.includes(e.id));
  // Vài tập nằm ở hai chuyên đề nhưng cùng video: chỉ tính giờ một lần
  const seconds = [...new Map(seen.flatMap((e) => e.parts.map(([, yt, m]) => [yt, m] as const))).values()].reduce((s, m) => s + m, 0);
  const rank = ranks.find(([n]) => seen.length >= n)![1];
  const up = [...ranks].reverse().find(([n]) => n > seen.length);
  const rows = cases.map((c) => ({ file: c, count: c.episodes.filter((e) => watched.includes(e.id)).length }));
  const solved = rows.filter((r) => r.count === r.file.episodes.length).length;

  return (
    <main className="cb">
      <header className="cb-head">
        <div>
          <h1>Sổ thám tử</h1>
          <p className="cb-rank">{rank}</p>
          <p className="cb-up">{up ? `Xem thêm ${up[0] - seen.length} tập nữa để lên “${up[1]}”.` : "Bạn đã đi hết mọi chuyên đề."}</p>
          <dl>
            <div><dd>{seen.length}<small>/{all.length}</small></dd><dt>tập đã xem</dt></div>
            <div><dd>{solved}<small>/{cases.length}</small></dd><dt>chuyên đề đã xong</dt></div>
            <div><dd className="long">{duration(seconds)}</dd><dt>theo dấu vụ án</dt></div>
          </dl>
        </div>
        <ShareCard seen={seen.length} total={all.length} rank={rank} rows={rows.map((r) => ({ slug: r.file.slug, name: r.file.name, count: r.count, of: r.file.episodes.length }))} />
      </header>

      <div className="cb-shelves">
        {rows.map(({ file, count }) => (
          <section key={file.slug} className={`shelf shelf-${file.slug}`} aria-labelledby={`s-${file.slug}`}>
            <div className="shelf-title">
              <h2 id={`s-${file.slug}`}><Link href={`/ho-so/${file.slug}`}>{file.name}</Link></h2>
              <p><b>{count}/{file.episodes.length}</b> {things[file.slug]}</p>
            </div>
            <ol>
              {file.episodes.map((e) => {
                const on = watched.includes(e.id), mark = guesses[e.id]?.mark;
                const extra = file.slug === "hattori-heiji" ? votes[e.id] && (votes[e.id] === "dong" ? "Conan thắng" : "Heiji thắng") : file.slug === "kaito-kid" && mark ? marks[mark] : "";
                return (
                  <li key={e.id}>
                    <Link href={`/xem/${e.id}`} className={on ? "tok on" : "tok"} title={e.title} aria-label={`Tập ${e.number}: ${e.title}${on ? ", đã xem" : ", chưa xem"}`}>
                      <span className="tok-art"><Icon name={e.icon} size={40} width={3.4} /></span>
                      <span className="tok-no">{e.number}</span>
                      {extra && <span className="tok-extra">{extra}</span>}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>

      <div className="cb-tools"><Transfer /><InstallApp /></div>
    </main>
  );
}
