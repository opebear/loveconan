import { episodes, type Episode } from "./episodes";

export type CaseFile = {
  slug: string; name: string; title: string; subject: string; note: string[]; episodes: Episode[];
};

// Mã YouTube của từng tập: "mã tập": "phần sau v= trong link", ví dụ "kid-76": "abcdEFGH123"
const youtube: Record<string, string> = {};

// [số tập, tên, ghi chú, biểu tượng, dòng thay ghi chú khi giấu tình tiết]
const make = (key: string, color: string, rows: [string, string, string, string?, string?][]): Episode[] =>
  rows.map(([number, title, note, icon, teaser]) => ({
    id: `${key}-${parseInt(number)}`, number, title, note, color, youtubeId: youtube[`${key}-${parseInt(number)}`] ?? "", icon, teaser,
  }));

export const cases: CaseFile[] = [
  { slug: "ao-den", name: "Áo Đen", title: "Lần theo sợi chỉ đỏ", subject: "Tổ chức Áo đen", note: ["Kẻ cầm đầu", "là ai?"], episodes },
  { slug: "kaito-kid", name: "Kaito Kid", title: "Truy tìm siêu trộm", subject: "Kaito Kid", note: ["Hắn biến mất", "cách nào?"],
    episodes: make("kid", "#2c4a7c", [
      ["76", "Conan đối đầu Kaito Kid", "Lần chạm trán đầu tiên", "gem"],
      ["219", "Cuộc hội ngộ thám tử", "Shinichi đấu Kid", "lens"],
      ["356", "Đi bộ trên không", "Màn trình diễn kỳ diệu", "moon"],
      ["469–470", "Kid và bốn kiệt tác", "Vụ trộm tranh", "frame"],
      ["515", "Ảo thuật dịch chuyển", "Kid biến mất tức thì", "wand"],
      ["537–538", "Kid và két sắt kiên cố", "Thử thách mở khóa", "vault"],
    ]) },
  { slug: "tham-tu-nhi", name: "Đội Thám Tử Nhí", title: "Nhật ký đội thám tử", subject: "Đội Thám Tử Nhí", note: ["Huy hiệu", "đã sẵn sàng!"],
    episodes: make("nhi", "#2f6150", [
      ["4", "Bản đồ mật mã đô thị", "Cuộc săn kho báu", "map"],
      ["165", "Đội thám tử mất tích", "Chuyến cắm trại", "tent"],
      ["509", "Đỏ, trắng, vàng", "Manh mối màu sắc", "flag"],
      ["563–564", "Đối đầu nhóm cướp", "Tình thế nguy hiểm", "bolt"],
      ["571–572", "Kho báu nhà kho ma", "Truy tìm báu vật", "chest"],
      ["880", "Dinh thự ma", "Trú mưa gặp chuyện lạ", "house"],
    ]) },
  { slug: "hattori-heiji", name: "Hattori Heiji", title: "Thám tử miền Tây", subject: "Hattori Heiji", note: ["Đông hay Tây", "giỏi hơn?"],
    episodes: make("heiji", "#8a5a24", [
      ["48–49", "Án mạng nhà ngoại giao", "Heiji xuất hiện", "door"],
      ["57–58", "Kẻ cuồng Holmes", "Heiji gặp lại Conan", "lens"],
      ["77–78", "Cái chết ở danh gia", "Chuỗi tai nạn lạ", "house"],
      ["118", "Án mạng liên hoàn Naniwa", "Cuộc rượt ở Osaka", "car"],
      ["141–142", "Phòng kín trước đám cưới", "Đêm trước hôn lễ", "bell"],
      ["174", "Bản giao hưởng sát nhân", "Mối hận 20 năm", "note"],
    ]) },
  { slug: "shinichi-ran", name: "Shinichi & Ran", title: "Chuyện chưa nói", subject: "Shinichi và Ran", note: ["Bao giờ", "cậu về?"],
    episodes: make("ran", "#8a2432", [
      ["1", "Vụ án tàu lượn siêu tốc", "Buổi đi chơi định mệnh", "rail", "Buổi đi chơi"],
      ["188–193", "Sự trở lại liều lĩnh", "Shinichi trở về", "bell", "Cậu ấy về"],
      ["286–288", "Vụ án ở New York", "Ký ức của Ran", "city", "New York"],
      ["521–524", "Kẻ sát nhân Kudo Shinichi", "Nỗi lòng của Ran", "lens", "Một cái tên quen"],
      ["616–621", "Khải huyền của Holmes", "Lời tỏ tình ở London", "clock", "London"],
      ["927–928", "Chuyến du lịch đỏ thẫm", "Câu trả lời ở Kyoto", "leaf", "Kyoto"],
    ]) },
];

export const caseOfEpisode = (id: string) => cases.find((c) => c.episodes.some((e) => e.id === id));
