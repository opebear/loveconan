import type { Metadata } from "next";
import Link from "next/link";
import { Says } from "@/components/Guide";

export const metadata: Metadata = { title: "Mất mạng", robots: { index: false } };

export default function Page() {
  return (
    <main className="page lost">
      <div>
      <Says who="ven">Mất sóng rồi. Tôi đứng đây canh, có mạng lại thì mình đi tiếp.</Says>
      <div className="sheet seal-box">
        <h1>Mất liên lạc với hiện trường</h1>
        <p>Máy bạn đang không có mạng và trang này chưa được lưu lại. Các chuyên đề vẫn mở được.</p>
        <div className="actions">
          <Link href="/" className="btn gold">Về cửa vào</Link>
          <Link href="/tim-kiem" className="btn ghost">Tìm hồ sơ</Link>
        </div>
      </div>
      </div>
    </main>
  );
}
