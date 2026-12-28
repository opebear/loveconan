// Phông riêng của từng chuyên đề. preload: false để trình duyệt chỉ tải phông khi trang thật sự dùng tới.
import { Be_Vietnam_Pro, Dancing_Script, Josefin_Sans, Lora, Mali, Oswald, Playfair_Display } from "next/font/google";

export const base = Be_Vietnam_Pro({ subsets: ["vietnamese", "latin"], weight: ["400", "600", "800"] });

const play = Playfair_Display({ subsets: ["vietnamese", "latin"], weight: ["500", "800"], style: ["normal", "italic"], variable: "--font-play", preload: false });
const oswald = Oswald({ subsets: ["vietnamese", "latin"], weight: ["600", "700"], variable: "--font-oswald", preload: false });
const mali = Mali({ subsets: ["vietnamese", "latin"], weight: ["400", "600", "700"], variable: "--font-mali", preload: false });
const lora = Lora({ subsets: ["vietnamese", "latin"], weight: ["400", "600"], variable: "--font-lora", preload: false });
const script = Dancing_Script({ subsets: ["vietnamese", "latin"], weight: ["600"], variable: "--font-script", preload: false });
const josefin = Josefin_Sans({ subsets: ["vietnamese", "latin"], weight: ["600", "700"], variable: "--font-josefin", preload: false });

export const themeFonts = [play, oswald, mali, lora, script, josefin].map((f) => f.variable).join(" ");
