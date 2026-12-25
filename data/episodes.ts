import { videos, type Part } from "./videos";

export type Episode = {
  id: string;
  number: string; // số tập bản Việt (POPS), hiện to trên thẻ
  jp: string; // số tập bản Nhật, hiện nhỏ bên cạnh
  title: string;
  note: string;
  color: string;
  icon: string; // biểu tượng trên thẻ, tên trong components/art.tsx
  teaser?: string; // dòng thay cho ghi chú khi người xem bật "Giấu tình tiết"
  parts: Part[]; // video từng phần, xem data/videos.ts
  seconds: number; // tổng thời lượng các phần
};

// [số tập Nhật, tên, ghi chú, biểu tượng, dòng thay ghi chú khi giấu tình tiết]
export type Row = [jp: string, title: string, note: string, icon: string, teaser?: string];

// Mã tập = tiền tố chuyên đề + số tập Nhật đầu tiên, ví dụ "kid-76". Số tập Việt suy ra từ data/videos.ts.
export const make = (prefix: string, color: string, rows: Row[]): Episode[] =>
  rows.map(([jp, title, note, icon, teaser]) => {
    const id = `${prefix}${parseInt(jp)}`;
    const parts = videos[id] ?? [];
    const vn = parts.flatMap(([n]) => n.split("–"));
    const number = vn.length === 0 ? jp : vn.length === 1 ? vn[0] : `${vn[0]}–${vn[vn.length - 1]}`;
    return { id, number, jp, title, note, color, icon, teaser, parts, seconds: parts.reduce((s, [, , m]) => s + m, 0) };
  });

// Giây thành chữ, chỉ làm tròn khi hiện: 6165 -> "1 giờ 43 phút"
export const duration = (seconds: number) => {
  const m = Math.round(seconds / 60);
  return [m >= 60 && `${Math.floor(m / 60)} giờ`, m % 60 > 0 && `${m % 60} phút`].filter(Boolean).join(" ") || "0 phút";
};
