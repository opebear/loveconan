export type Episode = {
  id: string;
  number: string;
  title: string;
  note: string;
  youtubeId: string; // phần sau "v=" trong link YouTube
  color: string;
  icon?: string; // biểu tượng trên thẻ, tên trong components/art.tsx
  teaser?: string; // dòng thay cho ghi chú khi người xem bật "Giấu tình tiết"
};

// Số tập theo bản Nhật, hãy đối chiếu lại trước khi công bố
export const episodes: Episode[] = [
  { id: "1", number: "1", title: "Vụ án trên tàu lượn siêu tốc", note: "Shinichi bị teo nhỏ", youtubeId: "", color: "#8a2432", icon: "rail" },
  { id: "129", number: "129", title: "Cô gái đến từ Tổ chức", note: "Haibara Ai xuất hiện", youtubeId: "", color: "#2c4a7c", icon: "pill" },
  { id: "176", number: "176–178", title: "Tái ngộ Tổ chức Áo đen", note: "Lần theo dấu Gin", youtubeId: "", color: "#2f6150", icon: "car" },
  { id: "345", number: "345", title: "Đối đầu Tổ chức Áo đen", note: "Đấu trí với Vermouth", youtubeId: "", color: "#6a3d7a", icon: "mask" },
  { id: "425", number: "425", title: "Black Impact", note: "Chạm tới ông trùm", youtubeId: "", color: "#8a5a24", icon: "aim" },
  { id: "491", number: "491–504", title: "Đỏ và đen", note: "FBI đối đầu Tổ chức", youtubeId: "", color: "#8a2432", icon: "duel" },
];
