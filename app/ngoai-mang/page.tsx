import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Mất mạng", robots: { index: false } };

export default function Page() {
  return (
    <main className="page lost">
      <div className="sheet seal-box">
        <h1>Mất liên lạc với hiện trường</h1>
        <p>Máy bạn đang không có mạng và trang này chưa được lưu lại. Sổ thám tử và các chuyên đề vẫn mở được.</p>
        <div className="actions">
          <Link href="/so-tham-tu" className="btn gold">Mở sổ thám tử</Link>
          <Link href="/" className="btn ghost">Về cửa vào</Link>
        </div>
      </div>
    </main>
  );
}
