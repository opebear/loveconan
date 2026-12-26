import Link from "next/link";
import Guide from "@/components/Guide";
import type { CaseFile } from "@/data/cases";
import { duration } from "@/data/episodes";
import "./EpisodeTable.css";

const words = ["Không", "Một", "Hai", "Ba", "Bốn", "Năm", "Sáu", "Bảy", "Tám", "Chín", "Mười"];

// Bảng tra tập dưới mỗi chuyên đề: cho người cần tra nhanh số tập và cho máy tìm kiếm. Màu và phông theo chuyên đề, xem EpisodeTable.css
export default function EpisodeTable({ file }: { file: CaseFile }) {
  const eps = file.episodes, total = eps.reduce((s, e) => s + e.seconds, 0);
  return (
    <section className="tra" data-theme={file.slug} aria-labelledby="tra-tap">
      <Guide file={file} />
      <h2 id="tra-tap">{file.subject} ở những tập nào?</h2>
      <p>
        {words[eps.length] ?? eps.length} vụ nên xem về {file.subject} trong Thám tử lừng danh Conan, xếp theo thứ tự bản Nhật{total > 0 && `, tổng cộng ${duration(total).replaceAll(" ", "\u00a0")}`}. Bắt đầu từ tập {eps[0].number} (bản Nhật tập {eps[0].jp}). Số tập theo bản phát hành ở Việt Nam, trùng với tên video trên kênh POPS Anime.
      </p>
      <table>
        <thead><tr><th scope="col">Tập Việt</th><th scope="col">Tên tập</th><th scope="col">Tập Nhật</th><th scope="col">Thời lượng</th></tr></thead>
        <tbody>
          {eps.map((e) => (
            <tr key={e.id}>
              <td>{e.number}</td>
              <td><Link href={`/xem/${e.id}`}>{e.title}</Link></td>
              <td>{e.jp}</td>
              <td>{e.seconds > 0 ? duration(e.seconds) : "Chưa có video"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
