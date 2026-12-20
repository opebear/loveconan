import Link from "next/link";

export const metadata = { title: "Giới thiệu · Hồ sơ Áo Đen" };

export default function Page() {
  return (
    <main className="page">
      <h1 className="pt">Giới thiệu và thông báo</h1>
      <div className="sheet doc">
        <h2>Đây là web của người hâm mộ</h2>
        <p>Hồ sơ Áo Đen là trang do fan tự làm, <b>không phải trang chính thức</b> và không liên kết với tác giả, nhà sản xuất hay đơn vị phát hành của bộ truyện.</p>
        <h2>Về video</h2>
        <p>Trang không lưu trữ hay tải lên video. Các tập chỉ được nhúng từ kênh phát hành hợp pháp trên YouTube. Nếu một video không còn xem được, vui lòng báo để chúng tôi cập nhật.</p>
        <h2>Về nội dung</h2>
        <p>Tóm tắt và thông tin nhân vật do chúng tôi tự viết, không sao chép từ nguồn khác và cố ý không tiết lộ diễn biến. Số tập đánh theo bản phát sóng ở Nhật, có thể khác bản lồng tiếng.</p>
        <h2>Về bản quyền</h2>
        <p>Tên nhân vật, tên tác phẩm và mọi quyền liên quan thuộc về chủ sở hữu. Nếu bạn là chủ sở hữu và muốn gỡ hoặc chỉnh sửa nội dung, hãy liên hệ qua trang góp ý.</p>
        <p><Link href="/gop-y" className="btn">Báo lỗi hoặc góp ý</Link></p>
      </div>
    </main>
  );
}
