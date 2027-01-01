// Văn phòng Ngõ Nhỏ: nhân vật riêng của web, tự nghĩ ra, không có trong truyện. Hình ở scripts/hinh/doi.mjs, "art" là tên hình. "say": lời dẫn dưới bảng chuyên đề lúc chưa xem vụ nào, đang xem dở ({n} là số vụ còn lại), xem đủ.
export type Guide = { name: string; kind: string; role: string; blurb: string; color: string; art: string; href: string; to: string; slug?: string; say?: [first: string, going: string, done: string] };

export const crew: Guide[] = [
  { name: "Vện", kind: "Chó vện", role: "Thám tử tập sự, dẫn người mới", art: "ven", color: "#1f5f6e", href: "/xem/1", to: "Đi cùng Vện từ tập 1",
    blurb: "Mặc áo mưa cả ngày nắng, vì “biết đâu được”. Đánh hơi rất giỏi, chỉ hay mất dấu khi đi ngang hàng bánh mì." },
  { name: "Than", kind: "Mèo mun", role: "Giữ kho hồ sơ", art: "than", color: "#6d4a24", href: "/ho-so/ao-den", to: "Mở hồ sơ Áo Đen",
    blurb: "Nối các vụ với nhau bằng một cuộn chỉ đỏ. Nhớ hết mọi hồ sơ, trừ chỗ vừa để cuộn chỉ.",
    slug: "ao-den", say: ["Chỉ đỏ đây. Bạn cầm một đầu, tôi giữ đầu kia, mình bắt đầu từ hồ sơ số một.", "Còn {n} hồ sơ chưa nối. Tôi để sẵn trên bàn rồi, đừng làm rối cuộn chỉ.", "Nối xong cả sáu. Giờ thì đọc mảnh giấy ở góc bảng đi, tôi canh cửa cho."] },
  { name: "Rằm", kind: "Cú", role: "Gác đêm, ngắm trăng", art: "ram", color: "#2b418c", href: "/ho-so/kaito-kid", to: "Mở hồ sơ Kaito Kid",
    blurb: "Đêm nào cũng thức, đếm từng bóng bay ngang mặt trăng. Nói ít, và lần nào cũng nói đúng lúc.",
    slug: "kaito-kid", say: ["Đêm nay trăng sáng. Lật thư, đoán trước đã, rồi hẵng xem.", "Còn {n} lá thư chưa mở. Tôi thức được, còn bạn?", "Sáu đêm, sáu lần biến mất. Bạn đoán trúng mấy lần, tôi có đếm cả đấy."] },
  { name: "Cốm", kind: "Ếch xanh", role: "Vẽ bản đồ", art: "com", color: "#2f7d4a", href: "/ho-so/tham-tu-nhi", to: "Mở hồ sơ Đội Thám Tử Nhí",
    blurb: "Đội lá sen thay ô. Bản đồ nào cũng có một dấu X, kể cả bản đồ đường đi chợ.",
    slug: "tham-tu-nhi", say: ["Đi theo dấu chân nhé! Dấu X là chỗ hay nhất, nên tớ để cuối.", "Còn {n} huy hiệu nữa là tới dấu X. Tớ vừa vẽ thêm đường tắt.", "Đủ huy hiệu rồi! Giải mật mã đi, tớ không nhắc đâu. Thôi, nhắc một tí cũng được."] },
  { name: "Cam", kind: "Gấu trúc đỏ", role: "Soát vé tàu", art: "cam", color: "#a8441c", href: "/ho-so/hattori-heiji", to: "Mở hồ sơ Hattori Heiji",
    blurb: "Thuộc giờ tàu của cả tuyến. Mê tranh luận, và luôn đòi xem vé trước khi chịu nghe lý lẽ.",
    slug: "hattori-heiji", say: ["Xin mời xuất trình vé. Chưa có thì chọn một vụ, tàu chạy ngay.", "Còn {n} vé chưa soát. Nhớ chấm bên nào phá án trước, tôi ghi sổ.", "Đã soát đủ sáu vé. Về kết quả Đông, Tây thì tôi xin phép còn tranh luận."] },
  { name: "Mây", kind: "Thỏ", role: "Đưa thư", art: "may", color: "#9c4a5c", href: "/ho-so/shinichi-ran", to: "Mở hồ sơ Shinichi & Ran",
    blurb: "Một tai luôn gập vì mải nghe chuyện. Không bao giờ đọc trộm thư, chỉ đoán theo nét chữ ngoài phong bì.",
    slug: "shinichi-ran", say: ["Sáu bưu thiếp, xin đọc đúng thứ tự. Thư mà đọc ngược thì buồn lắm.", "Còn {n} bưu thiếp chưa tới tay bạn. Tôi đi nhanh hết mức rồi.", "Phát xong tấm cuối cùng. Hôm nay tôi được nghỉ sớm, cảm ơn bạn đã đợi."] },
  { name: "Sương", kind: "Cáo tuyết", role: "Thắp đèn", art: "suong", color: "#5d3a6e", href: "/ho-so/haibara-ai", to: "Mở hồ sơ Haibara Ai",
    blurb: "Tối nào cũng đi một vòng thắp đèn cho những ô cửa còn tối. Khăn len tự đan, mũi nào cũng lệch.",
    slug: "haibara-ai", say: ["Tối quá nhỉ. Xem một tập, tôi sẽ thắp một ô cửa.", "Còn {n} ô cửa tối. Cứ từ từ, đèn của tôi còn nhiều dầu.", "Cả nhà sáng rồi. Vào đi, ngoài này lạnh."] },
  { name: "Đá", kind: "Rùa", role: "Thủ thư, tra cứu", art: "da", color: "#5c6b35", href: "/tim-kiem", to: "Nhờ Đá tìm tập",
    blurb: "Tìm gì cũng ra, miễn là bạn chờ được. Ngăn tủ số 12 đã khóa từ lâu, hỏi thì cụ chỉ cười." },
];

// Hàng xóm Ngõ Nhỏ: tám người sống quanh văn phòng, cũng là nhân vật riêng của web. Hiện không hiện ở trang nào (31/12/2026). Hình ở scripts/hinh/hang-xom.mjs.
export const neighbors: Pick<Guide, "name" | "role" | "blurb" | "color" | "art">[] = [
  { name: "Bà Sáu", role: "Bán trà đầu ngõ", art: "sau", color: "#7b4a63",
    blurb: "Ngồi một chỗ mà biết hết chuyện cả ngõ. Ai hỏi gì bà cũng cười, rót trà trước rồi mới kể." },
  { name: "Tín", role: "Giao báo buổi sớm", art: "tin", color: "#24508f",
    blurb: "Đạp xe qua từng cửa lúc trời còn tối. Tin nóng mấy cũng giao đúng giờ, chỉ hay giao nhầm nhà." },
  { name: "Thoa", role: "Sửa đồng hồ", art: "thoa", color: "#23616a",
    blurb: "Nghe tiếng tích tắc là đoán được đồng hồ chạy sai mấy phút. Đồng hồ của chính mình thì luôn chậm." },
  { name: "Bác Lực", role: "Gác ngõ ban đêm", art: "luc", color: "#39427a",
    blurb: "Đi ba vòng mỗi tối, đèn pin luôn đầy. Tiếng động lạ nào rồi cũng hóa ra là mèo." },
  { name: "Na", role: "Thả diều, đếm mây", art: "na", color: "#2f7fa8",
    blurb: "Bảy tuổi, rụng một răng cửa. Đứng thấp nên hay thấy những thứ người lớn bỏ qua." },
  { name: "Khải", role: "Chụp ảnh dạo", art: "khai", color: "#7a1c26",
    blurb: "Trông như đang ngủ gật, vậy mà chưa lỡ khoảnh khắc nào. Ảnh rửa xong mới biết mình đã chụp gì." },
  { name: "Vy", role: "Gánh hoa buổi sớm", art: "vy", color: "#1f6f68",
    blurb: "Nhớ khách theo loại hoa họ mua. Ai bỗng đổi hoa là Vy biết ngay có chuyện." },
  { name: "Ông Tư", role: "Thợ khóa", art: "tu", color: "#8a3f52",
    blurb: "Mở được mọi ổ khóa trong ngõ, nhưng lần nào cũng gõ cửa trước. Chìa nhà mình thì hay để quên." },
];
