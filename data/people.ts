// Hồ sơ nhân vật. "first" là mã tập nên xem để gặp nhân vật.
// "art" là tên tệp ảnh trong public/anh-nhan-vat/ (không kèm đuôi). "focus" là phần ảnh giữ lại khi cắt về 3:4 (kiểu object-position, mặc định "50% 0%": giữ mép trên để không mất đầu).
// "credit" là dòng nguồn ảnh, có điền mới hiện ở mặt sau thẻ.
export type Person = { name: string; alias: string; role: string; blurb: string; first?: string; art: string; color: string; focus?: string; credit?: string };

export const people: Person[] = [
  { name: "Edogawa Conan", alias: "Kudo Shinichi", role: "Thám tử học sinh bị teo nhỏ", art: "edogawa-conan", color: "#1f6fae",
    blurb: "Thám tử trung học nổi tiếng, bị cho uống thuốc lạ và biến thành một cậu bé. Cậu giấu thân phận để tìm ra Tổ chức đứng sau.", first: "1" },
  { name: "Mori Ran", alias: "", role: "Bạn thuở nhỏ của Shinichi", art: "mori-ran", color: "#8a2432",
    blurb: "Giỏi karate, sống cùng cha là thám tử Mori Kogoro, luôn chờ ngày Shinichi trở về.", first: "1" },
  { name: "Haibara Ai", alias: "", role: "Người từng ở Tổ chức Áo đen", art: "haibara-ai", color: "#6a3d7a",
    blurb: "Thông minh, ít nói, biết nhiều về loại thuốc đã thu nhỏ Conan. Trở thành đồng minh đặc biệt.", first: "ai-129" },
  { name: "Hattori Heiji", alias: "", role: "Thám tử miền Tây", art: "hattori-heiji", color: "#b8410f",
    blurb: "Thám tử học sinh đến từ Osaka, vừa là đối thủ vừa là bạn thân của Conan.", first: "heiji-48" },
  { name: "Kaito Kid", alias: "Siêu trộm 1412", role: "Siêu trộm bí ẩn", art: "kaito-kid", color: "#2c4a9c",
    blurb: "Xuất hiện bằng những màn ảo thuật gây choáng, báo trước cả giờ lẫn nơi ra tay.", first: "kid-76" },
  { name: "Gin", alias: "", role: "Thành viên Tổ chức Áo đen", art: "gin", color: "#5b6272",
    blurb: "Một trong những gương mặt đáng sợ nhất của Tổ chức, xuất hiện từ chính tập mở đầu.", first: "1" },
  { name: "Vermouth", alias: "", role: "Thành viên Tổ chức Áo đen", art: "vermouth", color: "#8a2f56",
    blurb: "Bí ẩn và khó đoán, là đối thủ đáng gờm trong các hồ sơ đấu trí với Tổ chức.", first: "345" },
  { name: "Yoshida Ayumi", alias: "Đội Thám Tử Nhí", role: "Cô bé của Đội Thám Tử Nhí", art: "yoshida-ayumi", color: "#2f7d5f",
    blurb: "Bạn cùng lớp của Conan, hồn nhiên, tốt bụng và gan dạ hơn vẻ ngoài. Rất quý Conan.", first: "nhi-4" },
  { name: "Tsuburaya Mitsuhiko", alias: "Đội Thám Tử Nhí", role: "Cậu bé ham hiểu biết", art: "tsuburaya-mitsuhiko", color: "#2b5f9a",
    blurb: "Bạn cùng lớp của Conan, chăm học, lễ phép, biết nhiều chuyện khoa học và hay suy luận cùng cả đội.", first: "nhi-4" },
  { name: "Kojima Genta", alias: "Đội Thám Tử Nhí", role: "Đội trưởng tự phong", art: "kojima-genta", color: "#a8691c",
    blurb: "Bạn cùng lớp của Conan, to con, tốt bụng, mê cơm lươn và luôn xông lên trước cả đội.", first: "nhi-4" },
  { name: "Mori Kogoro", alias: "Kogoro ngủ gật", role: "Thám tử tư, cha của Ran", art: "mori-kogoro", color: "#34507a",
    blurb: "Chủ văn phòng thám tử Mori, ham vui và hay chủ quan. Nổi danh nhờ những lần vừa ngủ vừa phá án." },
  { name: "Agasa Hiroshi", alias: "Tiến sĩ Agasa", role: "Nhà phát minh hàng xóm", art: "agasa-hiroshi", color: "#2f6d63",
    blurb: "Người đầu tiên tin câu chuyện của Conan và chế cho cậu nhiều món đồ nghề dùng khi phá án.", first: "1" },
  { name: "Suzuki Sonoko", alias: "", role: "Bạn thân của Ran", art: "suzuki-sonoko", color: "#8c2f6b",
    blurb: "Tiểu thư nhà tài phiệt Suzuki, thẳng tính, vui vẻ và rất mê các chàng trai tài giỏi." },
  { name: "Toyama Kazuha", alias: "", role: "Bạn thuở nhỏ của Heiji", art: "toyama-kazuha", color: "#1f7a68",
    blurb: "Cô gái Osaka nhanh nhẹn, biết võ aikido, luôn mang theo lá bùa may mắn và để mắt tới Heiji.", first: "heiji-118" },
  { name: "Akai Shuichi", alias: "", role: "Tay súng bắn tỉa", art: "akai-shuichi", color: "#3b4a5e",
    blurb: "Ít nói, mắt sắc, luôn đội mũ len. Kiên trì bám theo dấu Tổ chức Áo đen.", first: "345" },
  { name: "Amuro Toru", alias: "", role: "Nhân viên quán cà phê Poirot", art: "amuro-toru", color: "#9a5a2c",
    blurb: "Vui vẻ, khéo tay, xin làm học trò của thám tử Mori. Suy luận sắc hơn vẻ ngoài rất nhiều." },
];
