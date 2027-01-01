"use client";
import { useState } from "react";
import { all } from "@/data/all";
import { site } from "@/data/site";

export default function FeedbackForm() {
  const [kind, setKind] = useState("Sai link video");
  const [ep, setEp] = useState(all[0].id);
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  const [issue, setIssue] = useState("");
  const send = async () => {
    const e = all.find((x) => x.id === ep)!;
    const body = `Loại: ${kind}\nHồ sơ: ${e.caseName} · Tập ${e.number} (${e.title})\n\n${text}`;
    if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Góp ý: " + kind)}&body=${encodeURIComponent(body)}`;
      return;
    }
    const url = `${site.issues}?title=${encodeURIComponent(`Góp ý: ${kind}, tập ${e.number}`)}&body=${encodeURIComponent(body)}`;
    setIssue(url);
    window.open(url, "_blank", "noopener");
    try { await navigator.clipboard.writeText(body); setMsg("Đã mở phiếu góp ý trên GitHub, bạn bấm Submit để gửi. Không có tài khoản GitHub thì nội dung đã được sao chép, hãy gửi cho quản trị viên."); }
    catch { setMsg("Đã mở phiếu góp ý trên GitHub, bạn bấm Submit để gửi. Không có tài khoản GitHub thì tự sao chép nội dung dưới đây:\n\n" + body); }
  };
  return (
    <form className="sheet form" onSubmit={(e) => { e.preventDefault(); send(); }}>
      <label>Loại góp ý
        <select value={kind} onChange={(e) => setKind(e.target.value)}>
          <option>Sai link video</option><option>Sai thông tin tập</option><option>Muốn thêm hồ sơ</option><option>Góp ý khác</option>
        </select>
      </label>
      <label>Tập liên quan
        <select value={ep} onChange={(e) => setEp(e.target.value)}>
          {all.map((e) => <option key={e.id} value={e.id}>{e.caseName} · Tập {e.number} · {e.title}</option>)}
        </select>
      </label>
      <label>Nội dung
        <textarea rows={5} maxLength={1500} value={text} onChange={(e) => setText(e.target.value)} placeholder="Mô tả ngắn điều bạn muốn báo..." required />
      </label>
      <button className="btn gold" type="submit">{site.email ? "Tạo thư góp ý" : "Gửi góp ý trên GitHub"}</button>
      {msg && <p className="msg" role="status">{msg}{issue && <> <a href={issue} target="_blank" rel="noreferrer">Chưa thấy trang mới? Bấm vào đây.</a></>}</p>}
    </form>
  );
}
