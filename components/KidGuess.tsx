"use client";
import { useState } from "react";
import { play } from "@/components/sound";
import { setGuess, useProgress, type Guess, type Mark } from "@/components/progress";

// Các cách chung chung, không lấy từ tập nào nên không lộ tình tiết
export const ways: [string, string][] = [
  ["canh", "Bay bằng tàu lượn"], ["giatrang", "Cải trang, trà trộn"], ["anhsang", "Đánh lạc hướng"],
  ["may", "Máy móc giấu sẵn"], ["nguoi", "Có người giúp"], ["khac", "Cách khác"],
];
const wayName = (k: string) => ways.find(([w]) => w === k)?.[1] ?? "Cách khác";
export const marks: Record<Exclude<Mark, "">, string> = { trung: "Đoán trúng", gan: "Gần trúng", truot: "Kid thắng" };

// Câu đố Kaito Kid: đoán trước khi xem, thư được niêm phong, xem xong thì mở ra tự chấm
export default function KidGuess({ id }: { id: string }) {
  const { watched, guesses } = useProgress();
  const saved = guesses[id], seen = watched.includes(id);
  const [draft, setDraft] = useState<Guess | null>(null);
  const way = draft?.way ?? "";

  if (saved && !draft) {
    const quote = <blockquote>{wayName(saved.way)}{saved.text && <>: “{saved.text}”</>}</blockquote>;
    if (!seen) return (
      <section className="w-guess sealed" aria-labelledby="w-guess">
        <span className="w-wax" aria-hidden="true">K</span>
        <div><h2 id="w-guess">Lời đoán đã niêm phong</h2><p>Xem xong, bấm “Đánh dấu đã xem” thì thư tự mở để bạn chấm.</p></div>
        <button type="button" onClick={() => setDraft(saved)}>Đoán lại</button>
      </section>
    );
    return (
      <section className="w-guess" aria-labelledby="w-guess">
        <h2 id="w-guess">{saved.mark ? marks[saved.mark] : "Mở thư: bạn đoán đúng không?"}</h2>
        <p>Trước khi xem, bạn viết:</p>
        {quote}
        {saved.mark ? <button type="button" onClick={() => setGuess(id, { ...saved, mark: "" })}>Chấm lại</button> : (
          <div className="w-ways">
            {(Object.entries(marks) as [Mark, string][]).map(([m, label]) => <button key={m} type="button" onClick={() => { setGuess(id, { ...saved, mark: m }); play(m === "truot" ? "clack" : "thud"); }}>{label}</button>)}
          </div>
        )}
      </section>
    );
  }
  if (seen && !draft) return null; // xem rồi mới đoán thì không còn là đố

  return (
    <form className="w-guess" aria-labelledby="w-guess" onSubmit={(e) => { e.preventDefault(); if (way) { setGuess(id, { way, text: draft!.text.trim(), mark: "" }); setDraft(null); play("thud"); } }}>
      <h2 id="w-guess">Đoán trước khi xem: Kid sẽ thoát bằng cách nào?</h2>
      <div className="w-ways" role="radiogroup" aria-labelledby="w-guess">
        {ways.map(([k, label]) => <label key={k}><input type="radio" name="way" value={k} checked={way === k} onChange={() => setDraft({ way: k, text: draft?.text ?? "", mark: "" })} /><span>{label}</span></label>)}
      </div>
      {way && (
        <div className="w-seal">
          <input aria-label="Viết rõ hơn, không bắt buộc" placeholder="Viết rõ hơn, không bắt buộc" maxLength={200} value={draft!.text} onChange={(e) => setDraft({ ...draft!, text: e.target.value })} />
          <button type="submit" className="btn">Niêm phong</button>
        </div>
      )}
    </form>
  );
}
