import { make, type Episode } from "./episodes";

export type CaseFile = {
  slug: string; name: string; title: string; subject: string; note: string[]; episodes: Episode[];
};

// Tên tập theo bản phát hành ở Việt Nam (kênh POPS Anime)
export const cases: CaseFile[] = [
  { slug: "ao-den", name: "Áo Đen", title: "Lần theo sợi chỉ đỏ", subject: "Tổ chức Áo đen", note: ["Kẻ cầm đầu", "là ai?"],
    episodes: make("", "#a3121f", [
      ["1", "Vụ án mạng trên tàu lượn siêu tốc", "Shinichi bị teo nhỏ", "rail"],
      ["129", "Cô gái bí ẩn từ Tổ chức Áo đen", "Haibara Ai xuất hiện", "pill"],
      ["176–178", "Đụng độ với Tổ chức Áo đen", "Lần theo dấu Gin", "car"],
      ["345", "Chạm trán với Băng Áo đen", "Đấu trí với Vermouth", "mask"],
      ["425", "Thời điểm Tổ chức Áo đen ra tay", "Tổ chức nhắm vào Mori", "aim"],
      ["491–504", "Cuộc chiến giữa đỏ và đen", "FBI đối đầu Tổ chức", "duel"],
    ]) },
  { slug: "kaito-kid", name: "Kaito Kid", title: "Truy tìm siêu trộm", subject: "Kaito Kid", note: ["Hắn biến mất", "cách nào?"],
    episodes: make("kid-", "#2c4a9c", [
      ["76", "Conan đối đầu với siêu trộm", "Lần chạm trán đầu tiên", "gem"],
      ["219", "Cuộc hội ngộ của các thám tử", "Shinichi đấu Kid", "lens"],
      ["356", "Siêu trộm và màn trình diễn đi trên không trung", "Màn trình diễn kỳ diệu", "moon"],
      ["469–470", "Siêu trộm Kid và tứ danh họa", "Vụ trộm tranh", "frame"],
      ["515", "Thuật dịch chuyển tức thời của Kid", "Kid biến mất tức thì", "wand"],
      ["537–538", "Kaito Kid với két sắt Tanuki", "Thử thách mở khóa", "vault"],
    ]) },
  { slug: "tham-tu-nhi", name: "Đội Thám Tử Nhí", title: "Nhật ký đội thám tử", subject: "Đội Thám Tử Nhí", note: ["Huy hiệu", "đã sẵn sàng!"],
    episodes: make("nhi-", "#2f7d5f", [
      ["4", "Ám hiệu con cá phát sáng", "Cuộc săn kho báu", "map"],
      ["165", "Đội thám tử nhí biến mất", "Trại tập kịch rối", "tent"],
      ["509", "Đỏ, trắng, vàng và đội thám tử nhí", "Manh mối màu sắc", "flag"],
      ["563–564", "Đội thám tử nhí đối đầu toán cướp ngân hàng", "Tình thế nguy hiểm", "bolt"],
      ["571–572", "Trận chiến kho báu trong nhà kho quái vật", "Truy tìm báu vật", "chest"],
      ["880", "Đội thám tử nhí và ngôi nhà ma", "Trú mưa gặp chuyện lạ", "house"],
    ]) },
  { slug: "hattori-heiji", name: "Hattori Heiji", title: "Thám tử miền Tây", subject: "Hattori Heiji", note: ["Đông hay Tây", "giỏi hơn?"],
    episodes: make("heiji-", "#b8410f", [
      ["48–49", "Vụ án giết nhà ngoại giao", "Heiji xuất hiện", "door"],
      ["57–58", "Án mạng Sherlock Holmes", "Heiji gặp lại Conan", "lens"],
      ["77–78", "Vụ án những cái chết hàng loạt của một gia đình danh giá", "Chuỗi tai nạn lạ", "house"],
      ["118", "Vụ án giết người hàng loạt ở Naniwa", "Cuộc rượt ở Osaka", "car"],
      ["141–142", "Án mạng trong phòng kín đêm trước ngày cưới", "Đêm trước hôn lễ", "bell"],
      ["174", "Âm mưu 20 năm trước", "Mối hận 20 năm", "note"],
    ]) },
  { slug: "shinichi-ran", name: "Shinichi & Ran", title: "Chuyện chưa nói", subject: "Shinichi và Ran", note: ["Bao giờ", "cậu về?"],
    episodes: make("ran-", "#b3273f", [
      ["1", "Vụ án mạng trên tàu lượn siêu tốc", "Buổi đi chơi định mệnh", "rail", "Buổi đi chơi"],
      ["188–193", "Sự hồi sinh liều lĩnh", "Shinichi trở về", "bell", "Cậu ấy về"],
      ["286–288", "Kudo Shinichi và án mạng ở New York", "Ký ức của Ran", "city", "New York"],
      ["521–523", "Kẻ sát nhân Kudo Shinichi", "Nỗi lòng của Ran", "lens", "Một cái tên quen"],
      ["616–621", "Sách khải huyền của Holmes", "Lời tỏ tình ở London", "clock", "London"],
      ["927–928", "Chuyến du khảo nhuốm đỏ", "Câu trả lời ở Kyoto", "leaf", "Kyoto"],
    ]) },
  { slug: "haibara-ai", name: "Haibara Ai", title: "Ngôi nhà sáng đèn", subject: "Haibara Ai", note: ["Có ai", "ở nhà không?"],
    episodes: make("ai-", "#6a5486", [
      ["129", "Cô gái bí ẩn từ Tổ chức Áo đen", "Bạn mới chuyển lớp", "pill"],
      ["176–178", "Đụng độ với Tổ chức Áo đen", "Giấc mơ về Gin", "car"],
      ["230–231", "Vị hành khách bí ẩn", "Chuyến xe buýt đi trượt tuyết", "bus"],
      ["340–341", "Bí mật trong nhà vệ sinh", "Căn nhà cũ của cha mẹ", "house"],
      ["699–700", "Bóng đen tiếp cận bí mật của Haibara", "Chuyến cắm trại ở Gunma", "tent"],
      ["701–704", "Chuyến tàu tốc hành bí ẩn", "Đoàn tàu không báo trước ga cuối", "train"],
    ]) },
];

export const caseOfEpisode = (id: string) => cases.find((c) => c.episodes.some((e) => e.id === id));
