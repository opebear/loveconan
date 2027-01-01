import Link from "next/link";
import InstallApp from "@/components/InstallApp";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta({ title: "Giới thiệu", description: "LoveConan là web của người hâm mộ Thám tử lừng danh Conan, không chính thức. Video nhúng từ kênh POPS Anime, tiến độ xem chỉ lưu trên máy của bạn.", path: "/gioi-thieu" });

export default function Page() {
  return (
    <main className="page">
      <h1 className="pt">Giới thiệu và thông báo</h1>
      <div className="sheet doc">
        <h2>Đây là web của người hâm mộ</h2>
        <p>LoveConan là trang do fan tự làm, <b>không phải trang chính thức</b> và không liên kết với tác giả, nhà sản xuất hay đơn vị phát hành của bộ truyện.</p>
        <h2>Về video</h2>
        <p>Trang không lưu trữ hay tải lên video. Các tập chỉ được nhúng từ <a href="https://www.youtube.com/@POPSAnime" target="_blank" rel="noreferrer">kênh POPS Anime</a> trên YouTube; khung YouTube chỉ tải khi bạn bấm phát. Nếu một video không còn xem được, vui lòng báo để chúng tôi cập nhật.</p>
        <h2>Về nội dung</h2>
        <p>Tóm tắt và thông tin nhân vật do chúng tôi tự viết, không sao chép từ nguồn khác và cố ý không tiết lộ diễn biến. Số tập ghi to là số của bản Việt, trùng với tên video; số bản Nhật ghi nhỏ bên cạnh.</p>
        <h2>Về dữ liệu của bạn</h2>
        <p>Tập đã xem, chỗ đang xem dở, phiếu chấm và lời đoán chỉ lưu trên trình duyệt của bạn, không gửi đi đâu.</p>
        <InstallApp />
        <h2>Về bản quyền</h2>
        <p>Tên nhân vật, tên tác phẩm và mọi quyền liên quan thuộc về chủ sở hữu. Nếu bạn là chủ sở hữu và muốn gỡ hoặc chỉnh sửa nội dung, hãy liên hệ qua trang góp ý.</p>
        <p><Link href="/gop-y" className="btn gold">Báo lỗi hoặc góp ý</Link></p>
      </div>
    </main>
  );
}
