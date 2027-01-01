# LoveConan

Xem *Thám tử lừng danh Conan* theo chuyên đề thay vì theo số tập. Sáu chuyên đề, mỗi chuyên đề là một thế giới riêng, có cách theo dõi tiến độ riêng.

**Trang chạy thật:** https://opebear.github.io/loveconan

![Cửa vào: sáu cánh cửa, mỗi cánh một chuyên đề](docs/cua-vao.jpg)

| Chuyên đề | Hình ảnh | Cách chơi |
|---|---|---|
| **Tổ chức Áo Đen** | Phòng tối, ảnh hồ sơ, chỉ đỏ | Xem xong hồ sơ nào, sợi chỉ chạy tới đó và một dòng bôi đen được mở |
| **Kaito Kid** | Đêm trăng, thư báo trước | Đoán cách Kid biến mất, niêm phong lời đoán, xem xong thì mở thư tự chấm |
| **Đội Thám Tử Nhí** | Bản đồ kho báu trên vở kẻ ô | Dán đủ 6 huy hiệu thì mở được mật mã ở dấu X |
| **Hattori Heiji** | Đông gặp Tây, vé tàu | Chấm xem Conan hay Heiji phá án trước |
| **Shinichi & Ran** | Sáu bưu thiếp, một sợi chỉ | Đọc theo thứ tự, có công tắc giấu tình tiết |
| **Haibara Ai** | Ngôi nhà đêm tuyết | Xem xong một tập thì một ô cửa sáng đèn; đủ sáu ô thì cả nhà sáng |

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
    <td><img src="docs/haibara-ai.jpg" alt="Chuyên đề Haibara Ai"></td>
  </tr>
</table>

![Trang xem tập: banner riêng của từng vụ, mặc màu của chuyên đề](docs/trang-xem.jpg)

![Hồ sơ nhân vật: thẻ lật hai mặt](docs/nhan-vat.jpg)

- **Đủ video 36 tập**, 100 video nhúng từ kênh [POPS Anime](https://www.youtube.com/@POPSAnime). Tập nhiều phần có dãy nút chọn phần, nhớ phần đang xem, hết phần thì nhắc phần kế.
- **Banner riêng cho cả 36 vụ**, đều là cảnh tự vẽ, trang trí theo chuyên đề.
- **Hồ sơ nhân vật** dạng thẻ lật: mặt trước là hình, bấm để đọc thông tin ở mặt sau.
- **Cài như ứng dụng** trên điện thoại, máy tính; mất mạng vẫn mở được các chuyên đề, trừ video.

Tiến độ xem, giây đang xem dở, phiếu chấm, lời đoán và tùy chọn chỉ lưu trên trình duyệt của người xem. Trang không có máy chủ, không cần tài khoản.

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
| `npm run kiem-video` | Kiểm 100 video còn mở được, còn cho nhúng, đúng kênh, xem được ở Việt Nam; ghi ngày đăng của từng video vào `data/ngay-dang.json`. Chạy ở Việt Nam, vài tháng một lần |
| `npm run anh-chia-se` | Tạo ảnh xem trước khi chia sẻ link cho từng chuyên đề, từng tập (`public/chia-se/`). Chạy sau `npm run build`; cần Node 22 và Edge hoặc Chrome |
| `npm run ve-hinh` | Vẽ lại hình minh họa trong `art/` sau khi sửa `scripts/hinh/` |
| `npm run kiem-css` | Tìm lớp CSS trùng tên giữa các tệp: Next giữ CSS của trang đã mở, trùng tên thì quay lại trang trước sẽ vỡ hình |
| `npm run check` | Kiểm CSS, lint, kiểm kiểu TypeScript và dựng thử; nên chạy trước khi gửi Pull Request |

## Thêm nội dung

**Thêm hoặc thay video.** Chỉ dùng video từ kênh phát hành hợp pháp. Sửa trong `data/videos.ts`: mỗi tập một danh sách phần, mỗi phần gồm số tập bản Việt, mã YouTube (phần sau `v=` trong link) và số giây. Mã tập là phần cuối địa chỉ trang xem, ví dụ `/xem/kid-76` là `kid-76`.

```ts
"kid-76": [
  ["59", "hcY7uWA9Smk", 1508],
  ["60", "QQVylX0tpIY", 1618],
],
```

Số tập bản Việt trên thẻ tự suy ra từ danh sách này. Sửa xong chạy `npm run kiem-video`: máy tìm kiếm cần ngày đăng thật thì mới nhận video.

**Thêm tập.** Thêm một dòng vào chuyên đề trong `data/cases.ts` (số tập bản Nhật, tên, ghi chú, biểu tượng), rồi thêm video như trên, dựng lại và chạy `npm run anh-chia-se <mã tập>`.

**Thêm hình cho tập.** Mỗi cảnh là một hàm trong `scripts/hinh/canh*.mjs` (mỗi chuyên đề một tệp), khung 1600x900, đặt tên theo mã tập. Chạy `npm run ve-hinh`, rồi thêm một dòng vào `components/Scene.tsx`. Muốn cảnh chuyển động ở banner thì gắn lớp `fx-*` (tuyết, mưa, lửa, khói, đèn...), danh sách ở đầu `scripts/ve-hinh.mjs`. Riêng vé tàu ở chuyên đề Hattori Heiji dùng sáu ga của một tuyến tàu tự nghĩ ra (`scripts/hinh/canh-tau.mjs`), xếp theo thứ tự vé, không minh họa nội dung tập. Phần cảnh lộ ra trong banner chỉnh ở `focus` trong `components/CaseBanner.tsx`. Tập chưa có cảnh thì tự dùng biểu tượng, banner chỉ có chữ.

**Văn phòng Ngõ Nhỏ.** Tám nhân vật riêng của web (Vện, Than, Rằm, Cốm, Cam, Mây, Sương, Đá), không có trong truyện, không hiện ở trang Nhân vật. Mỗi chuyên đề có một người dẫn đường nói theo số vụ đã xem (`components/Guide.tsx`). Lời giới thiệu và lời thoại ở `data/crew.ts`, hình ở `scripts/hinh/doi.mjs`. **Hàng xóm Ngõ Nhỏ** là tám người sống quanh văn phòng (Bà Sáu, Tín, Thoa, Bác Lực, Na, Khải, Vy, Ông Tư), hiện không hiện ở trang nào: lời giới thiệu ở `neighbors` trong `data/crew.ts`, hình ở `scripts/hinh/hang-xom.mjs`.

**Thay hình thẻ nhân vật.** Đặt ảnh bạn có quyền dùng vào `public/anh-nhan-vat/`, tên theo `art` trong `data/people.ts`: `edogawa-conan`, `mori-ran`, `haibara-ai`, `hattori-heiji`, `kaito-kid`, `gin`, `vermouth`, `yoshida-ayumi`, `tsuburaya-mitsuhiko`, `kojima-genta`, `mori-kogoro`, `agasa-hiroshi`, `suzuki-sonoko`, `toyama-kazuha`, `akai-shuichi`, `amuro-toru` (đuôi webp, jpg, jpeg hoặc png; khung 3:4, nên từ 900x1200 px). Dựng lại là thẻ tự dùng ảnh đó. Ảnh khác tỷ lệ được cắt từ dưới lên, giữ mép trên; muốn đổi thì điền `focus`, ví dụ `"50% 20%"`. Bộ đang dùng là ảnh minh họa tạo bằng AI: không phải ảnh chính thức. Nguồn ảnh điền ở `credit`, hiện ở mặt sau thẻ. Chưa có ảnh hoặc tệp ảnh hỏng thì thẻ hiện khung chờ có tên nhân vật. Nguồn và điều kiện dùng từng ảnh ghi ở `docs/nguon-anh-nhan-vat.md`; hình biểu trưng cũ ở `scripts/hinh/the.mjs` không còn hiện ở trang này.

**Thêm chuyên đề.** Thêm một mục vào `cases` trong `data/cases.ts`. Chuyên đề mới tự dùng bảng điều tra chung (`components/Board.tsx`). Muốn có giao diện riêng thì viết một thành phần rồi khai báo trong `app/ho-so/[slug]/page.tsx`. Cửa vào (`components/Doors.tsx`) cần thêm một cánh cửa, hình vẽ ở `scripts/hinh/cua.mjs`. Bảng tra tập dưới chuyên đề tự sinh từ dữ liệu, chỉ cần thêm một dòng màu trong `components/EpisodeTable.css`.

**Nhận góp ý qua email.** Điền `email` trong `data/site.ts`.

## Tìm kiếm và chia sẻ link

Tiêu đề, mô tả, địa chỉ chuẩn, thẻ chia sẻ và dữ liệu cấu trúc của mọi trang nằm ở `data/seo.ts`, tự suy ra từ chuyên đề và video. Trang mới thì khai `export const metadata = pageMeta({ ... })`. Tập nằm ở hai chuyên đề thì địa chỉ chuẩn là trang ở chuyên đề đứng trước.

Để Google biết tới trang (làm một lần):

1. Vào [Google Search Console](https://search.google.com/search-console), thêm tài sản loại "Tiền tố URL": `https://opebear.github.io/loveconan/`.
2. Chọn cách xác minh "Thẻ HTML", chép mã trong `content="..."` vào `google` ở `data/site.ts`, đưa lên `main`, rồi bấm Xác minh.
3. Mục Sơ đồ trang web: gửi `sitemap.xml`.

Trang nằm trong thư mục con của `github.io` nên `robots.txt` đặt ở đây không có tác dụng; vì vậy phải gửi sơ đồ trang bằng tay. Dùng tên miền riêng thì thêm được `robots.txt`.

## Cấu trúc

```
app/                  các trang: cửa vào, ho-so/[slug], xem/[tap], nhan-vat, tim-kiem, ...
components/           giao diện từng chuyên đề (*Board.tsx), khung xem (Player.tsx), tiến độ (progress.ts)
art/                  hình minh họa: cảnh từng tập (canh), cửa trang chủ (cua), thẻ nhân vật (the), nhân vật riêng của web (doi, bản bỏ nền: nguoi; hàng xóm: hang-xom), con trỏ (con-tro)
data/                 chuyên đề (cases.ts), video (videos.ts), nhân vật, thông tin trang
public/sw.js          cho phép mở trang khi mất mạng
public/chia-se/       ảnh xem trước khi chia sẻ link
scripts/              xem thử bản xuất tĩnh (preview.mjs), kiểm video (kiem-video.mjs), vẽ hình (ve-hinh.mjs), ảnh chia sẻ (anh-chia-se.mjs)
docs/                 ảnh cho README
```

## Đưa lên mạng

Mỗi lần nhánh `main` thay đổi, GitHub Actions tự dựng và đưa lên GitHub Pages (`.github/workflows/nextjs.yml`). Đổi tên repo hoặc dùng tên miền riêng thì sửa `url` trong `data/site.ts`.

## Lưu ý

- Đây là trang của người hâm mộ, không chính thức, không liên kết với tác giả hay đơn vị phát hành. Tên nhân vật, tên tác phẩm thuộc về chủ sở hữu.
- Biểu tượng, cảnh từng tập và hình nền đều tự vẽ bằng SVG, không dùng hình ảnh chính thức.
- Số tập ghi to là số bản Việt, trùng với tên video trên POPS Anime; số bản Nhật ghi nhỏ bên cạnh. Tên tập theo bản phát hành ở Việt Nam.
