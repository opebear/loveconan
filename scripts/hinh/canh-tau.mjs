// Sáu ga của một tuyến tàu tự nghĩ ra, khung 1600x900, dùng cho vé tàu ở chuyên đề Hattori Heiji: từ ga sớm phía Đông tới ga cuối phía Tây.
// Không có nhân vật, không vẽ lại cảnh phim: vé thứ mấy dùng ga thứ mấy.
// Biển ga có số chấm bằng thứ tự ga (1 đến 6), không dùng chữ nên không phụ thuộc phông.
import { R, f, lg, rg, dots, rows, roi, toi } from "./but.mjs";

const NAU = "#2a1708", KEM = "#fff3d9";
// Tàu: vỏ xanh mòng két, dải kem, cửa san hô. Gốc ở mặt ray, đầu mũi bên phải. n: số toa, dem: đèn trong toa sáng
const toa = (x, mui, dem) => {
  const than = mui ? "M0 -98Q0 -112 14 -112H212Q262 -110 286 -58L298 -18H0z" : "M0 -98Q0 -112 14 -112H286Q300 -112 300 -98V-18H0z";
  const kinh = dem ? "#ffdf8e" : "#d5eef0", vien = "#0f4748";
  const cs = (mui ? [22, 72, 160] : [22, 72, 194, 244]).map((a) => `<rect x="${a}" y="-94" width="38" height="34" rx="9"/>`).join("");
  return `<g transform="translate(${x} 0)"><path d="M10 -18H288V-8H10z" fill="#1b2430"/><g fill="#1b2430"><circle cx="48" cy="-9" r="10"/><circle cx="80" cy="-9" r="10"/><circle cx="222" cy="-9" r="10"/><circle cx="254" cy="-9" r="10"/></g><path d="${than}" fill="#1f7f7c"/><path d="M0 -50H${mui ? 288 : 300}L${mui ? 293 : 300} -36H0z" fill="${KEM}"/><path d="M20 -112H${mui ? 206 : 280}V-119H20z" fill="${vien}"/><g fill="${kinh}" stroke="${vien}" stroke-width="3">${cs}</g><rect x="${mui ? 118 : 130}" y="-98" width="34" height="78" rx="6" fill="#e8674a"/><rect x="${mui ? 125 : 137}" y="-90" width="20" height="28" rx="5" fill="${kinh}"/>${mui ? `<path d="M212 -96Q246 -94 264 -60H212z" fill="${kinh}" stroke="${vien}" stroke-width="3"/><circle cx="284" cy="-42" r="7" fill="#fff6c8"/>` : ""}</g>`;
};
const tau = (x, y, s, n, dem) => `<g transform="translate(${x} ${y}) scale(${s})">${Array.from({ length: n }, (_, i) => toa(i * 306, i === n - 1, dem)).join("")}</g>`;
// Biển ga: khung gỗ, số chấm là thứ tự ga
const bien = (x, y, s, n) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-74 -70V0M74 -70V0" stroke="${NAU}" stroke-width="10"/><rect x="-104" y="-142" width="208" height="78" rx="12" fill="${KEM}" stroke="${NAU}" stroke-width="7"/><path d="M-90 -80H90" stroke="#e8674a" stroke-width="7"/>${Array.from({ length: n }, (_, i) => `<circle cx="${(i - (n - 1) / 2) * 27}" cy="-108" r="9.5" fill="${NAU}"/>`).join("")}</g>`;
const ray = (y, c = "#4a3a34", t = "#8d7a6c") => `<path d="${Array.from({ length: 48 }, (_, i) => `M${i * 34 + 4} ${y + 5}h20v11h-20z`).join("")}" fill="${c}"/><rect y="${y}" width="1600" height="6" fill="${t}"/>`;
const doi = (y, a, seed, c, n = 7) => { const r = R(seed), b = 1600 / n; let d = `M-20 900V${y}`, x = -20; for (let i = 0; i <= n; i++) { const nx = x + b; d += `Q${f(x + b / 2)} ${f(y - a * (.45 + r() * .9))} ${f(nx)} ${f(y - a * r() * .3)}`; x = nx; } return `<path d="${d}V900z" fill="${c}"/>`; };
const may = (x, y, s, c, o) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${o}"><rect x="-120" y="-18" width="250" height="36" rx="18"/><rect x="-70" y="-44" width="130" height="46" rx="23"/><rect x="10" y="-2" width="170" height="32" rx="16"/></g>`;
const cot = (x, y, h) => `<path d="M${x} ${y}V${y - h}M${x} ${y - h + 8}h46" stroke="#22303c" stroke-width="7" fill="none"/>`;

// 1. Ga sớm: sân ga vắng lúc mặt trời vừa lên
const ga1 = () => `<defs>${lg("ta1", [[0, "#1c3566"], [.5, "#7a6a94"], [.78, "#f3a27a"], [1, "#ffd9a0"]])}${rg("ta2", [[0, "#fff1c2", .95], [1, "#ffc27a", 0]])}${lg("ta3", [[0, "#34405f"], [1, "#222b45"]])}</defs>
 <rect width="1600" height="900" fill="url(#ta1)"/>${dots(40, 9, 0, 0, 1600, 220, .9, 2.2, .3, .8)}<circle cx="1060" cy="520" r="330" fill="url(#ta2)"/><circle cx="1060" cy="520" r="74" fill="#fff0bd"/>
 ${may(420, 300, 1.2, "#f7b79a", .5)}${may(1320, 250, .9, "#f7b79a", .45)}${doi(590, 120, 4, "#6b6791")}${doi(640, 80, 11, "#4d5280", 9)}
 <g fill="#363f66">${[[60, 90], [150, 130], [236, 70], [760, 80], [850, 120], [1230, 100], [1330, 150], [1430, 90]].map(([x, h]) => `<path d="M${x} 660V${660 - h}h72v${h}z"/>`).join("")}</g>
 <rect y="652" width="1600" height="60" fill="#3a3f5e"/>${ray(690)}${cot(980, 692, 330)}${cot(1420, 692, 330)}<path d="M0 396Q500 412 980 370T1600 372" stroke="#22303c" stroke-width="3" fill="none"/>
 ${tau(-160, 692, 1.36, 3, 1)}
 <path d="M0 724H1600V900H0z" fill="#8a7a86"/><path d="M0 724H1600V742H0z" fill="${KEM}"/><path d="M0 752H1600V762H0z" fill="#ffc94f"/><path d="M0 800H1600M0 850H1600M200 762L120 900M520 762L470 900M840 762L830 900M1160 762L1190 900M1480 762L1550 900" stroke="#75667a" stroke-width="3"/>
 <path d="M-20 96H1010L1060 150H-20z" fill="url(#ta3)"/><path d="M-20 150H1060V170H-20z" fill="#e8674a"/><g fill="#222b45"><rect x="250" y="168" width="24" height="610"/><rect x="850" y="168" width="24" height="610"/></g><path d="M262 250L342 170M262 250L182 170M862 250L942 170M862 250L782 170" stroke="#222b45" stroke-width="12"/>
 <path d="M560 170V214" stroke="#222b45" stroke-width="8"/><circle cx="560" cy="262" r="50" fill="${KEM}" stroke="#222b45" stroke-width="9"/><path d="M560 262V226M560 262L584 276" stroke="${NAU}" stroke-width="7" stroke-linecap="round"/>
 <g fill="#5a3424"><rect x="410" y="776" width="270" height="18" rx="6"/><rect x="410" y="728" width="270" height="16" rx="6"/><path d="M432 794h16v54h-16zM642 794h16v54h-16z"/></g><g><rect x="560" y="734" width="70" height="44" rx="8" fill="#c98a3c"/><path d="M582 734v-12h26v12" stroke="#7d4f1c" stroke-width="6" fill="none"/><path d="M560 754h70" stroke="#7d4f1c" stroke-width="5"/></g>
 ${bien(1270, 846, 1.35, 1)}${toi("ta9", .4)}`;

// 2. Cầu qua vịnh: vòm thép giữa trưa
const ga2 = () => { const vom = [0, 1, 2, 3].map((i) => { const x = -40 + i * 430; return `<path d="M${x} 560Q${x + 215} 250 ${x + 430} 560" fill="none" stroke="#d9902f" stroke-width="20"/><path d="${[1, 2, 3, 4, 5, 6, 7].map((k) => { const t = k / 8; return `M${f(x + 430 * t)} 560V${f(560 - 620 * t * (1 - t))}`; }).join("")}" stroke="#d9902f" stroke-width="8"/>`; }).join("");
 return `<defs>${lg("tb1", [[0, "#3f9fc4"], [.7, "#a9dfe2"], [1, "#e6f5e4"]])}${lg("tb2", [[0, "#5fbfc4"], [1, "#136a86"]])}${rg("tb3", [[0, "#fffbe0", .95], [1, "#fffbe0", 0]])}</defs>
 <rect width="1600" height="900" fill="url(#tb1)"/><circle cx="300" cy="150" r="220" fill="url(#tb3)"/><circle cx="300" cy="150" r="56" fill="#fffbe0"/>${may(720, 170, 1.4, "#fff", .85)}${may(1290, 110, 1, "#fff", .75)}${may(60, 300, 1, "#fff", .6)}
 <path d="M0 610Q180 500 330 560T640 600L700 640H0z" fill="#5c9d92"/><path d="M1010 640Q1150 480 1300 540T1600 500V640z" fill="#4b8d86"/><rect y="622" width="1600" height="280" fill="url(#tb2)"/>
 <g stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55">${(() => { const r = R(23); return Array.from({ length: 34 }, () => { const y = 650 + r() * 230, w = 20 + (y - 640) * .35; return `<path d="M${f(r() * 1560)} ${f(y)}h${f(w)}"/>`; }).join(""); })()}</g>
 ${vom}<path d="M0 560H1600V592H0z" fill="#a8641a"/><path d="M0 552H1600V562H0z" fill="#f0b558"/>${tau(300, 552, 1.02, 3, 0)}
 <g fill="#c7bda6">${[390, 820, 1250].map((x) => `<path d="M${x - 34} 592H${x + 34}L${x + 46} 760H${x - 46}z"/><path d="M${x - 62} 742H${x + 62}V776H${x - 62}z" fill="#a89d86"/>`).join("")}</g>
 ${[[190, 790, 1.2, "#fff6e2"], [1050, 730, .8, "#ffd45e"], [1430, 830, 1.35, "#f3795a"]].map(([x, y, s, c]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-62 0H66L44 30H-40z" fill="#5a3424"/><path d="M4 -8V-130L74 -8z" fill="${c}"/><path d="M-6 -8V-108L-52 -8z" fill="${c}" opacity=".8"/><path d="M-1 0V-138" stroke="${NAU}" stroke-width="5"/></g>`).join("")}
 <path d="M540 330q18-20 34 0 16-20 34 0M640 280q14-16 27 0 13-16 27 0M1120 300q16-18 30 0 14-18 30 0" fill="none" stroke="#24485a" stroke-width="6" stroke-linecap="round"/>${bien(640, 900, 1.05, 2)}`; };

// 3. Đồi chè: luống xanh cuối chiều
const ga3 = () => { const luong = (cx, cy, rx, ry, n, a, b) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${a}"/>` + Array.from({ length: n }, (_, i) => { const t = 1 - (i + .5) / n; return `<ellipse cx="${cx}" cy="${f(cy + (1 - t) * ry * .22)}" rx="${f(rx * t)}" ry="${f(ry * t)}" fill="none" stroke="${b}" stroke-width="13"/>`; }).join("");
 return `<defs>${lg("tc1", [[0, "#f2b25c"], [.6, "#ffe0a0"], [1, "#fff2cf"]])}${rg("tc2", [[0, "#fff8dc", .95], [1, "#fff8dc", 0]])}</defs>
 <rect width="1600" height="900" fill="url(#tc1)"/><circle cx="1210" cy="230" r="280" fill="url(#tc2)"/><circle cx="1210" cy="230" r="66" fill="#fffbe6"/>${may(380, 160, 1.3, "#fff4d6", .8)}${may(860, 240, .9, "#fff4d6", .7)}
 ${doi(440, 190, 6, "#b9b27a", 5)}${doi(480, 130, 15, "#8fa35f", 6)}${luong(180, 720, 520, 270, 11, "#6f9a3e", "#87b34d")}${luong(1420, 740, 560, 300, 12, "#648f39", "#7dab48")}
 <path d="M0 586Q800 556 1600 586V680H0z" fill="#a9824d"/><path d="M0 616H1600V632H0z" fill="#7d5a33"/>${ray(608, "#5a3f26", "#d2b48a")}${tau(330, 610, 1.08, 3, 0)}
 ${luong(760, 1010, 900, 360, 13, "#4f7f31", "#6b9f40")}${luong(60, 1060, 520, 300, 9, "#3f6c2a", "#588a37")}
 <g><path d="M1130 742h180v-84h-180z" fill="${KEM}"/><path d="M1104 664L1220 592 1336 664z" fill="#c4502f"/><rect x="1152" y="682" width="42" height="36" fill="#7b5a34"/><rect x="1228" y="680" width="46" height="62" fill="#7b5a34"/></g>
 ${[[1390, 744, 1], [1452, 760, 1.25], [96, 640, 1]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 0h14v-60h-14z" fill="#5a3f26"/><circle cy="-88" r="46" fill="#39662c"/><circle cx="-14" cy="-102" r="24" fill="#528638"/></g>`).join("")}
 ${bien(420, 872, 1.25, 3)}`; };

// 4. Đèo mưa: cầu đá qua thung lũng mùa lá đỏ
const ga4 = () => { const cay = (n, seed, y0, y1, x0, x1, s0, s1) => { const r = R(seed), c = ["#c9472b", "#e0742f", "#eda23c", "#a8352b"]; return Array.from({ length: n }, () => [x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), s0 + r() * (s1 - s0), c[Math.floor(r() * 4)]]).sort((a, b) => a[1] - b[1]).map(([x, y, s, m]) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s * 10) / 10})"><path d="M-4 0h8v-34h-8z" fill="#3b2723"/><path d="M0 -104Q38 -92 34 -56 30 -24 0 -24 -30 -24 -34 -56 -38 -92 0 -104z" fill="${m}"/><path d="M-6 -92Q-26 -78 -24 -54" stroke="#fff" stroke-width="5" opacity=".2" fill="none"/></g>`).join(""); };
 const hat = (() => { const r = R(41); return `<g stroke="#e3eef7" stroke-width="3" stroke-linecap="round" opacity=".5">${Array.from({ length: 110 }, () => { const x = r() * 1840, y = r() * 900, l = 26 + r() * 30; return `<path d="M${f(x)} ${f(y)}l${f(-l * .22)} ${f(l)}"/>`; }).join("")}</g>`; })();
 const nhip = Array.from({ length: 7 }, (_, i) => { const x = -30 + i * 200; return `M${x + 28} 900V600a72 78 0 0 1 144 0V900z`; }).join("");
 return `<defs>${lg("td1", [[0, "#50657c"], [.6, "#93a5b0"], [1, "#c5ccc8"]])}${lg("td2", [[0, "#9b8f86"], [1, "#6a605c"]])}<mask id="td3"><rect width="1600" height="900" fill="#fff"/><path d="${nhip}" fill="#000"/></mask></defs>
 <rect width="1600" height="900" fill="url(#td1)"/>${doi(400, 240, 8, "#7d8f9b", 5)}${doi(500, 190, 21, "#667079", 6)}${may(360, 330, 1.7, "#dfe6e6", .5)}${may(980, 400, 1.5, "#dfe6e6", .45)}${doi(640, 150, 3, "#8a4a35", 6)}${cay(46, 17, 600, 720, 0, 1300, .8, 1.3)}
 <path d="M0 850Q500 800 1000 860T1600 830V900H0z" fill="#5f8794"/>
 <g mask="url(#td3)"><rect y="484" width="1380" height="416" fill="url(#td2)"/><path d="${Array.from({ length: 9 }, (_, j) => `M0 ${528 + j * 44}H1380`).join("")}" stroke="#574e4b" stroke-width="3" opacity=".55"/></g><rect y="470" width="1400" height="20" fill="#b9ada2"/>
 ${tau(-10, 472, 1.12, 3, 1)}
 <path d="M1240 900V470Q1250 260 1420 190T1620 150V900z" fill="#6f3a2c"/>${cay(26, 29, 330, 470, 1330, 1600, .9, 1.4)}<path d="M1290 492V356a86 92 0 0 1 172 0V492z" fill="#b9ada2"/><path d="M1312 492V362a64 72 0 0 1 128 0V492z" fill="#1d1a22"/><path d="M1240 492H1600V900H1240z" fill="#6f3a2c"/>${cay(22, 33, 640, 900, 1280, 1600, 1.1, 1.7)}${cay(8, 37, 880, 930, 0, 260, 1.4, 1.9)}
 ${bien(1136, 471, .84, 4)}<g class="fx-rain">${hat}<g transform="translate(198 -900)">${hat}</g></g>${toi("td9", .45)}`; };

// 5. Cảng đèn: hải đăng lúc chạng vạng
const ga5 = () => { const nha = [[60, 190, 150], [262, 170, 118], [444, 220, 172], [676, 160, 126]], m = ["#7c3a4a", "#94503f", "#5f3a5c", "#7c3a4a"];
 return `<defs>${lg("te1", [[0, "#241f4d"], [.5, "#7b3f74"], [.82, "#ef7f5a"], [1, "#ffc27a"]])}${lg("te2", [[0, "#7a4470"], [1, "#1a1c42"]])}${lg("te3", [[0, "#fff3b8", 0], [1, "#fff3b8", .75]], 1, 0)}${rg("te4", [[0, "#fff3b8", .95], [1, "#fff3b8", 0]])}</defs>
 <rect width="1600" height="900" fill="url(#te1)"/>${dots(80, 13, 0, 0, 1600, 320, .9, 2.4, .3, .95)}${may(420, 330, 1.5, "#c9607a", .5)}${may(980, 420, 1.2, "#f39a74", .45)}
 <path d="M880 600Q1040 540 1200 590T1600 560V640H880z" fill="#4a2f5c"/><rect y="622" width="1600" height="278" fill="url(#te2)"/>
 <g fill="none" stroke="#2c1d3f" stroke-width="12"><path d="M960 620V330L1130 290M960 380L1130 290M960 330L880 372V420M925 620L960 440 995 620"/><path d="M1130 290V390" stroke-width="4"/></g><rect x="1108" y="390" width="44" height="34" fill="#e8674a"/>
 ${nha.map(([x, w, h], i) => `<path d="M${x} 622V${622 - h}L${x + w / 2} ${622 - h - 56} ${x + w} ${622 - h}V622z" fill="${m[i]}"/><path d="M${x - 10} ${622 - h}L${x + w / 2} ${622 - h - 62} ${x + w + 10} ${622 - h}" stroke="#2c1d3f" stroke-width="10" fill="none"/>${[0, 1, 2].map((k) => `<rect x="${f(x + 18 + k * (w - 36) / 3)}" y="${622 - h + 20}" width="${f((w - 36) / 3 - 12)}" height="30" rx="4" fill="${(i + k) % 3 ? "#ffd98a" : "#3c2745"}"/>`).join("")}`).join("")}
 <g class="fx-beam"><path d="M1370 236L200 40V340z" fill="url(#te3)"/></g>
 <path d="M1230 640Q1370 560 1520 640z" fill="#2c1d3f"/><path d="M1326 612L1344 280H1396L1414 612z" fill="${KEM}"/><path d="M1333 480H1407L1411 550H1329zM1340 350H1400L1403 412H1337z" fill="#e8674a"/><path d="M1326 280H1414V266H1326z" fill="#2c1d3f"/><rect x="1346" y="212" width="48" height="54" fill="#fff3b8"/><path d="M1336 212L1370 172 1404 212z" fill="#2c1d3f"/><circle cx="1370" cy="238" r="110" fill="url(#te4)"/>
 <path d="M0 700H1180V760H0z" fill="#3a2a4c"/><path d="M0 760H1180V790H0z" fill="#251a38"/><path d="M0 690H1180V702H0z" fill="#8c6a86"/>${tau(90, 692, 1.12, 3, 1)}
 <g stroke-linecap="round" stroke-width="7" stroke="#ffcf7a" opacity=".6">${(() => { const r = R(57); return Array.from({ length: 40 }, () => { const x = r() * 1500; return `<path d="M${f(x)} ${f(800 + r() * 92)}h${f(18 + r() * 60)}"/>`; }).join(""); })()}</g>
 <path d="M0 712H1180" fill="none" stroke="#1a1230" stroke-width="4"/>${Array.from({ length: 9 }, (_, i) => `<g transform="translate(${100 + i * 112} 734)"><circle r="26" fill="#ffb14a" opacity=".25"/><ellipse rx="13" ry="16" fill="#ffcf7a"/><path d="M-8 -16h16M-8 16h16" stroke="#7c3a4a" stroke-width="4"/></g>`).join("")}
 <g transform="translate(1390 800)"><path d="M-130 0H140L104 56H-100z" fill="#5a2c3c"/><path d="M-130 0H140L134 14H-122z" fill="${KEM}"/><path d="M-50 0V-62H36V0z" fill="${KEM}"/><rect x="-36" y="-48" width="26" height="24" fill="#ffd98a"/><rect x="0" y="-48" width="26" height="24" fill="#ffd98a"/><path d="M70 0V-120M70 -110L132 -4" stroke="#2c1d3f" stroke-width="6"/></g>
 ${bien(820, 898, 1.1, 5)}${toi("te9", .4)}`; };

// 6. Ga cuối: nhà ga gỗ trong đêm tuyết
const ga6 = () => { const tuyet = dots(150, 77, 0, 0, 1600, 900, 2, 5.5, .5, .95);
 return `<defs>${lg("tf1", [[0, "#0d1838"], [.65, "#2b4778"], [1, "#6f8fb8"]])}${rg("tf2", [[0, "#fff8dc", .8], [1, "#fff8dc", 0]])}${rg("tf3", [[0, "#ffcf7a", .75], [1, "#ffb14a", 0]])}${lg("tf4", [[0, "#eef4ff"], [1, "#a9bfe0"]])}</defs>
 <rect width="1600" height="900" fill="url(#tf1)"/>${dots(90, 3, 0, 0, 1600, 360, .9, 2.4, .3, .95)}<circle cx="350" cy="170" r="190" fill="url(#tf2)" opacity=".6"/><circle cx="350" cy="170" r="54" fill="#fdf6dc"/>
 <path d="M0 600L240 330 400 500 620 280 860 540 1060 360 1300 560 1460 420 1600 540V700H0z" fill="#3b578a"/><path d="M240 330L300 394 262 410 236 384 196 416 172 406zM620 280L700 366 656 380 622 350 580 392 536 372zM1060 360L1126 416 1084 426 1058 402 1022 430 994 416z" fill="#e6eefb"/>
 ${rows(17, 31, -20, 1620, 640, 120, 210, "#1d3560", "#c9d9f2")}<path d="M0 640Q400 610 800 636T1600 626V900H0z" fill="url(#tf4)"/>
 <circle cx="1130" cy="560" r="330" fill="url(#tf3)"/><g><rect x="960" y="470" width="390" height="190" fill="#6b3f2a"/><path d="${Array.from({ length: 7 }, (_, i) => `M960 ${496 + i * 26}H1350`).join("")}" stroke="#52301f" stroke-width="4"/><path d="M910 478L1010 366H1300L1400 478z" fill="#3a2a30"/><path d="M900 470L1004 350Q1156 334 1306 350L1410 470Q1380 486 1352 466 1300 482 1250 464 1190 484 1130 464 1070 484 1010 466 950 486 900 470z" fill="#f4f8ff"/><rect x="1262" y="306" width="42" height="66" fill="#52301f"/><path d="M1254 300h58v16h-58z" fill="#f4f8ff"/><g class="fx-smoke" fill="#c9d6ea" opacity=".5"><circle cx="1290" cy="270" r="20"/><circle cx="1312" cy="232" r="28"/><circle cx="1346" cy="188" r="36"/></g>
 <g fill="#ffdf8e" stroke="#3a2a30" stroke-width="7"><rect x="992" y="520" width="78" height="68"/><rect x="1240" y="520" width="78" height="68"/><rect x="1116" y="510" width="78" height="150"/></g><path d="M1031 520v68M992 554h78M1279 520v68M1240 554h78M1155 510v150" stroke="#3a2a30" stroke-width="5"/></g>
 <path d="M0 716H1600V740H0z" fill="#8ca6cc"/>${ray(732, "#39455e", "#5c6b88")}${tau(-190, 734, 1.42, 3, 1)}<path d="M-150 565H204M284 565H638M718 565H966" stroke="#f4f8ff" stroke-width="14" stroke-linecap="round"/>
 <g transform="translate(1210 736)"><path d="M0 0V-74M54 0V-74" stroke="#2a1f2c" stroke-width="13"/><rect x="-22" y="-92" width="98" height="30" rx="5" fill="#e8674a"/><path d="M-22 -92h98v-10q-48-14-98 0z" fill="#f4f8ff"/><circle cx="27" cy="-112" r="11" fill="#ff6a5a"/></g>
 <path d="M0 790Q260 748 560 788T1130 780 1600 770V900H0z" fill="#f1f6ff"/><path d="M0 846Q420 806 860 850T1600 836V900H0z" fill="#d3e0f4"/>${bien(1440, 850, 1.3, 6)}<path d="M1300 664Q1440 640 1578 664V678Q1440 660 1300 678z" fill="#f4f8ff"/>${roi(tuyet)}${toi("tf9", .4)}`; };

const canhTau = { "ga-1": ga1, "ga-2": ga2, "ga-3": ga3, "ga-4": ga4, "ga-5": ga5, "ga-6": ga6 };
export default canhTau;
