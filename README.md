# LoveConan

Xem *Thám tử lừng danh Conan* theo chuyên đề thay vì theo số tập. Năm chuyên đề, mỗi chuyên đề là một thế giới riêng, có cách theo dõi tiến độ riêng.

**Trang chạy thật:** https://opebear.github.io/loveconan

![Cửa vào: năm cánh cửa, mỗi cánh một chuyên đề](docs/cua-vao.jpg)

| Chuyên đề | Hình ảnh | Cách chơi |
|---|---|---|
| **Tổ chức Áo Đen** | Phòng tối, ảnh hồ sơ, chỉ đỏ | Xem xong hồ sơ nào, sợi chỉ chạy tới đó và một dòng bôi đen được mở |
| **Kaito Kid** | Đêm trăng, thư báo trước | Lật thư để biết mục tiêu, rồi đoán cách Kid biến mất |
| **Đội Thám Tử Nhí** | Bản đồ kho báu trên vở kẻ ô | Dán đủ 6 huy hiệu thì mở được mật mã ở dấu X |
| **Hattori Heiji** | Đông gặp Tây, vé tàu | Chấm xem Conan hay Heiji phá án trước |
| **Shinichi & Ran** | Sáu bưu thiếp, một sợi chỉ | Đọc theo thứ tự, có công tắc giấu tình tiết |

<table>
  <tr>
    <td><img src="docs/ao-den.jpg" alt="Chuyên đề Tổ chức Áo Đen"></td>
    <td><img src="docs/kaito-kid.jpg" alt="Chuyên đề Kaito Kid"></td>
  </tr>
  <tr>
    <td><img src="docs/tham-tu-nhi.jpg" alt="Chuyên đề Đội Thám Tử Nhí"></td>
    <td><img src="docs/hattori-heiji.jpg" alt="Chuyên đề Hattori Heiji"></td>
  </tr>
  <tr>
    <td><img src="docs/shinichi-ran.jpg" alt="Chuyên đề Shinichi và Ran"></td>
    <td><img src="docs/trang-xem.jpg" alt="Trang xem tập, mặc màu của chuyên đề"></td>
  </tr>
</table>

Tiến độ xem, phiếu chấm và tùy chọn chỉ lưu trên trình duyệt của người xem. Trang không có máy chủ, không cần tài khoản.

## Chạy tại máy

Cần Node.js 20.9 trở lên.

```bash
npm ci
npm run dev        # http://localhost:3000, sửa mã là trang tự cập nhật
```

| Lệnh | Việc |
|---|---|
| `npm run build` | Xuất trang tĩnh ra `out/` |
| `npm run preview` | Xem thử `out/` đúng như trên GitHub Pages |
| `npm run check` | Lint, kiểm kiểu TypeScript và dựng thử; nên chạy trước khi gửi Pull Request |

## Thêm nội dung

**Gắn video cho một tập.** Chỉ dùng video từ kênh phát hành hợp pháp. Lấy phần sau `v=` trong link YouTube.

- Chuyên đề Áo Đen: điền vào `youtubeId` của tập trong `data/episodes.ts`.
- Các chuyên đề khác: thêm một dòng vào `youtube` trong `data/cases.ts`. Mã tập là phần cuối địa chỉ trang xem, ví dụ `/xem/kid-76` là `kid-76`.

```ts
const youtube: Record<string, string> = {
  "kid-76": "abcdEFGH123",
};
```

**Thêm chuyên đề.** Thêm một mục vào `cases` trong `data/cases.ts`. Chuyên đề mới tự dùng bảng điều tra chung (`components/Board.tsx`). Muốn có giao diện riêng thì viết một thành phần rồi khai báo trong `app/ho-so/[slug]/page.tsx`. Cửa vào (`components/Doors.tsx`) cần thêm một cánh cửa.

**Nhận góp ý qua email.** Điền `email` trong `data/site.ts`.

## Cấu trúc

```
app/                  các trang: cửa vào, ho-so/[slug], xem/[tap], nhan-vat, tim-kiem, ...
components/           giao diện từng chuyên đề (*Board.tsx), hình vẽ SVG (art.tsx), tiến độ (progress.ts)
data/                 tập phim, chuyên đề, nhân vật, thông tin trang
scripts/preview.mjs   máy chủ xem thử bản xuất tĩnh
docs/                 ảnh cho README
```

## Đưa lên mạng

Mỗi lần nhánh `main` thay đổi, GitHub Actions tự dựng và đưa lên GitHub Pages (`.github/workflows/nextjs.yml`). Đổi tên repo hoặc dùng tên miền riêng thì sửa `url` trong `data/site.ts`.

## Lưu ý

- Đây là trang của người hâm mộ, không chính thức, không liên kết với tác giả hay đơn vị phát hành. Tên nhân vật, tên tác phẩm thuộc về chủ sở hữu.
- Biểu tượng và hình nền đều tự vẽ bằng SVG, không dùng hình ảnh chính thức.
- Số tập đánh theo bản phát sóng ở Nhật, có thể khác bản lồng tiếng.
