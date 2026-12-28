// Hồ sơ nhân vật: chữ và một hình biểu trưng tự vẽ (art/the/*.svg), không dùng ảnh chính thức. "first" là mã tập nên xem để gặp nhân vật.
export type Person = { name: string; alias: string; role: string; blurb: string; first?: string; art: string; color: string };

export const people: Person[] = [
  { name: "Edogawa Conan", alias: "Kudo Shinichi", role: "Thám tử học sinh bị teo nhỏ", art: "conan", color: "#1f6fae",
    blurb: "Thám tử trung học nổi tiếng, bị cho uống thuốc lạ và biến thành một cậu bé. Cậu giấu thân phận để tìm ra Tổ chức đứng sau.", first: "1" },
  { name: "Mori Ran", alias: "", role: "Bạn thuở nhỏ của Shinichi", art: "ran", color: "#8a2432",
    blurb: "Giỏi karate, sống cùng cha là thám tử Mori Kogoro, luôn chờ ngày Shinichi trở về.", first: "1" },
  { name: "Haibara Ai", alias: "", role: "Người từng ở Tổ chức Áo đen", art: "haibara", color: "#6a3d7a",
    blurb: "Thông minh, ít nói, biết nhiều về loại thuốc đã thu nhỏ Conan. Trở thành đồng minh đặc biệt.", first: "ai-129" },
  { name: "Hattori Heiji", alias: "", role: "Thám tử miền Tây", art: "heiji", color: "#b8410f",
    blurb: "Thám tử học sinh đến từ Osaka, vừa là đối thủ vừa là bạn thân của Conan.", first: "heiji-48" },
  { name: "Kaito Kid", alias: "Siêu trộm 1412", role: "Siêu trộm bí ẩn", art: "kid", color: "#2c4a9c",
    blurb: "Xuất hiện bằng những màn ảo thuật gây choáng, báo trước cả giờ lẫn nơi ra tay.", first: "kid-76" },
  { name: "Gin", alias: "", role: "Thành viên Tổ chức Áo đen", art: "gin", color: "#5b6272",
    blurb: "Một trong những gương mặt đáng sợ nhất của Tổ chức, xuất hiện từ chính tập mở đầu.", first: "1" },
  { name: "Vermouth", alias: "", role: "Thành viên Tổ chức Áo đen", art: "vermouth", color: "#8a2f56",
    blurb: "Bí ẩn và khó đoán, là đối thủ đáng gờm trong các hồ sơ đấu trí với Tổ chức.", first: "345" },
  { name: "Đội Thám Tử Nhí", alias: "Ayumi · Genta · Mitsuhiko", role: "Nhóm bạn nhỏ của Conan", art: "nhi", color: "#2f7d5f",
    blurb: "Ba người bạn cùng lớp, hay vô tình lao vào các vụ án và nhiều lần giúp Conan đi tới sự thật.", first: "nhi-4" },
];
