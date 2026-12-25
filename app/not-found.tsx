import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page lost">
      <div className="sheet seal-box">
        <span className="seal-big">NIÊM PHONG</span>
        <h1>Hồ sơ này đã bị niêm phong</h1>
        <p>Đường dẫn bạn tìm không có trong kho lưu trữ. Có thể hồ sơ chưa được mở hoặc địa chỉ đã gõ sai.</p>
        <div className="actions">
          <Link href="/" className="btn gold">Về cửa vào</Link>
          <Link href="/tim-kiem" className="btn ghost">Tìm hồ sơ khác</Link>
        </div>
      </div>
    </main>
  );
}
