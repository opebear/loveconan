// Hồ sơ nhân vật: chỉ chữ và ký hiệu, không dùng ảnh chính thức. Hãy đối chiếu lại trước khi công bố.
export type Person = { name: string; alias: string; role: string; blurb: string; first?: { id: string; label: string }; glyph: string; color: string };

export const people: Person[] = [
  { name: "Edogawa Conan", alias: "Kudo Shinichi", role: "Thám tử học sinh bị teo nhỏ", glyph: "C", color: "#2c4a7c",
    blurb: "Thám tử trung học nổi tiếng, bị cho uống thuốc lạ và biến thành một cậu bé. Cậu giấu thân phận để tìm ra Tổ chức đứng sau.", first: { id: "1", label: "Tập 1" } },
  { name: "Mori Ran", alias: "", role: "Bạn thuở nhỏ của Shinichi", glyph: "R", color: "#8a2432",
    blurb: "Giỏi karate, sống cùng cha là thám tử Mori Kogoro, luôn chờ ngày Shinichi trở về.", first: { id: "1", label: "Tập 1" } },
  { name: "Haibara Ai", alias: "", role: "Người từng ở Tổ chức Áo đen", glyph: "A", color: "#6a3d7a",
    blurb: "Thông minh, ít nói, biết nhiều về loại thuốc đã thu nhỏ Conan. Trở thành đồng minh đặc biệt.", first: { id: "129", label: "Tập 129" } },
  { name: "Hattori Heiji", alias: "", role: "Thám tử miền Tây", glyph: "H", color: "#8a5a24",
    blurb: "Thám tử học sinh đến từ Osaka, vừa là đối thủ vừa là bạn thân của Conan.", first: { id: "heiji-48", label: "Tập 48" } },
  { name: "Kaito Kid", alias: "Siêu trộm 1412", role: "Siêu trộm bí ẩn", glyph: "K", color: "#1f3a34",
    blurb: "Xuất hiện bằng những màn ảo thuật gây choáng, báo trước cả giờ lẫn nơi ra tay.", first: { id: "kid-76", label: "Tập 76" } },
  { name: "Gin", alias: "", role: "Thành viên Tổ chức Áo đen", glyph: "G", color: "#15171c",
    blurb: "Một trong những gương mặt đáng sợ nhất của Tổ chức, xuất hiện từ chính tập mở đầu.", first: { id: "1", label: "Tập 1" } },
  { name: "Vermouth", alias: "", role: "Thành viên Tổ chức Áo đen", glyph: "V", color: "#3c1f2a",
    blurb: "Bí ẩn và khó đoán, là đối thủ đáng gờm trong các hồ sơ đấu trí với Tổ chức.", first: { id: "345", label: "Hồ sơ tập 345" } },
  { name: "Đội Thám Tử Nhí", alias: "Ayumi · Genta · Mitsuhiko", role: "Nhóm bạn nhỏ của Conan", glyph: "N", color: "#2f6150",
    blurb: "Ba người bạn cùng lớp, hay vô tình lao vào các vụ án và nhiều lần giúp Conan đi tới sự thật." },
];
