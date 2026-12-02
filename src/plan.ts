import { z } from "zod";

export type Lang = "vi" | "en";
export type Copy = readonly [string, string];
export const tr = (copy: Copy, lang: Lang) => copy[lang === "vi" ? 0 : 1];
export const money = (value: number, lang: Lang) =>
  new Intl.NumberFormat(lang === "vi" ? "vi-VN" : "en-US", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);
export const tripStart = "2026-12-16T19:30:00+07:00";
export const tripEnd = "2026-12-20T09:00:00+07:00";
export const homestayUrl =
  "https://miensuongkhoi.com/trang-chu/chi-nhanh-ngo-thi-sy";
export const days = [16, 17, 18, 19, 20] as const;
export type TripDay = (typeof days)[number];
export const dayTitles: Record<TripDay, Copy> = {
  16: ["Gửi mèo, lên chuyến xe đêm", "Cat care, then the overnight bus"],
  17: ["Chạm vào bình yên", "A little peace in Đà Lạt"],
  18: ["ZooDoo & một chiều giữa hàng thông", "ZooDoo & an afternoon among the pines"],
  19: ["Chậm rãi trước lúc chia tay", "A slow goodbye"],
  20: ["Về nhà, đón bé mèo", "Home, with the cat"],
};
export const categories = ["travel", "food", "explore", "rest"] as const;
export type Category = (typeof categories)[number];
export const categoryNames: Record<Category, Copy> = {
  travel: ["Di chuyển", "Travel"],
  food: ["Ăn & cà phê", "Food & coffee"],
  explore: ["Khám phá", "Explore"],
  rest: ["Nghỉ ngơi", "Rest"],
};
export type Activity = {
  id: string;
  day: TripDay;
  start: string;
  end: string;
  endDay?: number;
  title: Copy;
  description: Copy;
  place: string;
  category: Category;
  optional?: boolean;
  range?: readonly [number, number];
};
const activities: Activity[] = [
  {
    id: "pet-care",
    day: 16,
    start: "19:30",
    end: "20:30",
    title: ["Gửi bé mèo & kiểm tra hành lý", "Cat care & a final packing check"],
    description: [
      "Gửi bé mèo từ tối 16 đến sáng 20/12, mang theo đồ dùng quen thuộc. File ghi 70.000đ × 3 = 210.000đ; cần xác nhận cách tính ngày và giờ đón.",
      "Arrange cat care from the evening of 16 Dec until the morning of 20 Dec, with familiar supplies. The workbook lists 70,000 VND × 3 = 210,000 VND; confirm billing days and pickup time.",
    ],
    place: "Nhà trẻ thú cưng TP.HCM",
    category: "rest",
    range: [210000, 210000],
  },
  {
    id: "grab-outbound",
    day: 16,
    start: "21:45",
    end: "22:15",
    title: ["GrabCar ra bến Phương Trang", "GrabCar to the FUTA station"],
    description: [
      "Đi từ điểm hẹn tại TP.HCM đến bến Phương Trang, 210 Lê Hồng Phong, Q.5. Dự toán 50.000đ; đến sớm để kiểm tra vé và hành lý.",
      "Travel from the HCMC meeting point to FUTA at 210 Lê Hồng Phong, District 5. Allow 50,000 VND and arrive early to check tickets and luggage.",
    ],
    place: "Phương Trang 210 Lê Hồng Phong TP.HCM",
    category: "travel",
    range: [50000, 50000],
  },
  {
    id: "outbound-bus",
    day: 16,
    start: "23:00",
    end: "08:00",
    endDay: 17,
    title: ["Xe đêm lên Đà Lạt", "Overnight bus to Đà Lạt"],
    description: [
      "Phương Trang, 2 vé × 320.000đ. Dự kiến đến Đà Lạt lúc 08:00 ngày 17/12; xác nhận giờ xe và loại giường. Mang áo khoác, bịt mắt và nút tai để ngủ trên xe.",
      "FUTA, 2 tickets × 320,000 VND. Expected arrival at 08:00 on 17 Dec; confirm departure and sleeper type. Bring a jacket, eye mask and earplugs.",
    ],
    place: "Bến xe liên tỉnh Đà Lạt",
    category: "travel",
    range: [640000, 640000],
  },
  {
    id: "arrival",
    day: 17,
    start: "08:00",
    end: "08:45",
    title: ["Gửi hành lý & nhận xe máy", "Leave luggage & collect the scooter"],
    description: [
      "Miền Sương Khói, 42 Ngô Thì Sỹ. Dòng này gồm 300.000đ tại homestay và 300.000đ thuê xe 3 ngày. Hỏi rõ khoản homestay buổi sáng có trùng tiền phòng phía dưới không; chưa tự trừ khỏi dự toán.",
      "Miền Sương Khói, 42 Ngô Thì Sỹ. This row includes 300,000 VND at the stay and 300,000 VND for a three-day scooter rental. Confirm whether the morning stay charge duplicates the room charge below; both are retained in the estimate.",
    ],
    place: "Miền Sương Khói 42 Ngô Thì Sỹ Đà Lạt",
    category: "travel",
    range: [600000, 600000],
  },
  {
    id: "breakfast1",
    day: 17,
    start: "08:45",
    end: "12:00",
    title: ["Bánh ướt lòng gà & Thông Chill", "Chicken rice sheets & Thông Chill"],
    description: [
      "Ăn sáng tại Hà Phương hoặc Liên, rồi cà phê/trà ở Thông Chill, ngắm rừng thông. Dự toán chung 200.000đ; ngồi yên một chút, không cần chạy nhiều điểm.",
      "Breakfast at Hà Phương or Liên, then coffee or tea at Thông Chill overlooking the pines. Combined estimate: 200,000 VND. Take your time instead of hopping between stops.",
    ],
    place: "Thông Chill Đà Lạt",
    category: "food",
    range: [200000, 200000],
  },
  {
    id: "checkin",
    day: 17,
    start: "12:00",
    end: "15:30",
    title: ["Ăn trưa, nhận phòng & ngủ bù", "Lunch, check in & catch up on sleep"],
    description: [
      "Ăn trưa nhẹ 200.000đ, phòng Miền Sương Khói dự kiến 300.000đ/đêm. Tổng dòng 500.000đ. Xác nhận giờ nhận phòng, rồi nghỉ sau chuyến xe đêm.",
      "A light lunch for 200,000 VND and an estimated 300,000 VND room night at Miền Sương Khói. Row total: 500,000 VND. Confirm check-in time, then rest after the overnight bus.",
    ],
    place: "Miền Sương Khói 42 Ngô Thì Sỹ Đà Lạt",
    category: "rest",
    range: [500000, 500000],
  },
  {
    id: "lake",
    day: 17,
    start: "15:30",
    end: "18:00",
    title: ["Chiều chậm bên hồ Tuyền Lâm", "A slow afternoon at Tuyền Lâm Lake"],
    description: [
      "Đổ xăng dự kiến 50.000đ, chạy xe thư thả quanh hồ và ngắm hoàng hôn ở khu vực đập tràn. Dừng ở nơi an toàn; không cố chạy xe khi trời tối hoặc sương dày.",
      "Allow 50,000 VND for fuel, ride slowly around the lake and watch sunset near the spillway. Stop safely and avoid riding in darkness or thick fog.",
    ],
    place: "Đập tràn hồ Tuyền Lâm Đà Lạt",
    category: "explore",
    range: [50000, 50000],
  },
  {
    id: "dinner1",
    day: 17,
    start: "18:30",
    end: "21:30",
    title: ["Lẩu gà lá é & một vòng hồ", "Chicken hotpot & a lake stroll"],
    description: [
      "Lẩu gà lá é Tao Ngộ, tản bộ Hồ Xuân Hương và uống sữa đậu nành ở chợ đêm. Dự toán 250.000đ. Về nghỉ sớm nếu cơ thể mệt.",
      "Tao Ngộ chicken hotpot, a stroll by Xuân Hương Lake and soy milk at the night market. Estimate: 250,000 VND. Head back early if tired.",
    ],
    place: "Hồ Xuân Hương Đà Lạt",
    category: "food",
    range: [250000, 250000],
  },
  {
    id: "breakfast2",
    day: 18,
    start: "07:30",
    end: "08:30",
    title: ["Bánh căn nóng & trà ấm", "Warm bánh căn & hot tea"],
    description: [
      "Bánh căn Lệ hoặc Cô Thương, nhâm nhi trà ấm. Dự toán 150.000đ, bắt đầu buổi sáng không vội.",
      "Bánh căn at Lệ or Cô Thương with warm tea. Estimate: 150,000 VND. Start the morning without rushing.",
    ],
    place: "Bánh căn Lệ Đà Lạt",
    category: "food",
    range: [150000, 150000],
  },
  {
    id: "zoodoo",
    day: 18,
    start: "08:30",
    end: "13:00",
    title: ["ZooDoo: một buổi gần thiên nhiên", "ZooDoo: a morning close to nature"],
    description: [
      "Xe trung chuyển từ Quảng trường Lâm Viên. 2 vé × 150.000đ + xe 50.000đ/người/chiều, tổng 500.000đ cho hai người gồm xe hai chiều. Xác nhận giờ xe, suất tham quan và giá vé; không tự ý cho thú ăn.",
      "Shuttle from Lâm Viên Square. 2 tickets × 150,000 VND plus 50,000 VND per person per shuttle direction: 500,000 VND for two, including round-trip transport. Confirm shuttle times, visit slots and fares; do not feed animals without permission.",
    ],
    place: "ZooDoo Đà Lạt",
    category: "explore",
    range: [500000, 500000],
  },
  {
    id: "stay-transfer",
    day: 18,
    start: "13:00",
    end: "16:30",
    title: ["Chuyển sang Thùy Dương & nghỉ trưa", "Move to Thùy Dương & rest"],
    description: [
      "Trả phòng Miền Sương Khói, chuyển sang Thùy Dương. 350.000đ/đêm + phụ thu giữ phòng đến 23:00 ngày 19 dự đoán 250.000đ + ăn trưa 100.000đ = 700.000đ. Cần chốt giờ trả phòng cả hai nơi và phụ thu, không coi giữ phòng muộn là đã được đồng ý.",
      "Check out of Miền Sương Khói and move to Thùy Dương. 350,000 VND/night + an estimated 250,000 VND to keep the room until 23:00 on 19 Dec + 100,000 VND lunch = 700,000 VND. Confirm both checkout times and the surcharge; late room use is not yet agreed.",
    ],
    place: "Thùy Dương Homestay Đà Lạt",
    category: "rest",
    range: [700000, 700000],
  },
  {
    id: "villas",
    day: 18,
    start: "16:30",
    end: "18:30",
    title: ["Biệt thự cổ & hàng thông", "Old villas & a walk among the pines"],
    description: [
      "Đi bộ chậm trên cung Trần Hưng Đạo – Hùng Vương, ngắm biệt thự và hàng thông. Không có chi phí trong file; dừng nghỉ và chụp ảnh theo sức.",
      "Walk slowly along Trần Hưng Đạo – Hùng Vương, admiring villas and pine trees. No cost is listed in the workbook; take breaks and photos as you feel like it.",
    ],
    place: "Trần Hưng Đạo Hùng Vương Đà Lạt",
    category: "explore",
    range: [0, 0],
  },
  {
    id: "bbq",
    day: 18,
    start: "19:00",
    end: "21:30",
    title: ["BBQ ngoài trời & một bộ phim", "Outdoor BBQ & a quiet movie"],
    description: [
      "Dự toán BBQ 250.000đ, rồi về homestay xem phim nhẹ nhàng và nghỉ ngơi. Chưa chốt quán; trời mưa thì đổi sang chỗ ăn trong nhà.",
      "Allow 250,000 VND for BBQ, then return to the stay for a light movie and rest. The restaurant is not yet selected; choose indoor dining if it rains.",
    ],
    place: "Thùy Dương Homestay Đà Lạt",
    category: "food",
    range: [250000, 250000],
  },
  {
    id: "gifts",
    day: 19,
    start: "08:30",
    end: "12:00",
    title: ["Ngủ nướng, ăn sáng & mua quà", "Sleep in, breakfast & little gifts"],
    description: [
      "Ăn sáng muộn 150.000đ, dạo Chợ Đà Lạt và mua trà atiso, mứt, hồng treo gió với 200.000đ. Tổng 350.000đ; không cần mua đủ mọi món.",
      "A late breakfast for 150,000 VND, then browse Đà Lạt Market with 200,000 VND for artichoke tea, preserves and dried persimmons. Total: 350,000 VND; no need to buy everything.",
    ],
    place: "Chợ Đà Lạt",
    category: "food",
    range: [350000, 350000],
  },
  {
    id: "nap3",
    day: 19,
    start: "12:00",
    end: "16:00",
    title: ["Ăn trưa & nghỉ trong phòng", "Lunch & a proper room break"],
    description: [
      "Ăn trưa 150.000đ, nghỉ ngơi và tắm rửa tại Thùy Dương. Phụ thu giữ phòng đến 23:00 đã tính ở ngày 18, không cộng lần nữa; phải được homestay đồng ý trước.",
      "Lunch for 150,000 VND, then rest and shower at Thùy Dương. The surcharge for room use until 23:00 is already included on 18 Dec and is not counted again; prior agreement is required.",
    ],
    place: "Thùy Dương Homestay Đà Lạt",
    category: "rest",
    range: [150000, 150000],
  },
  {
    id: "farewell",
    day: 19,
    start: "16:00",
    end: "20:30",
    title: ["Một chiều chia tay bên hồ", "A farewell afternoon by the lake"],
    description: [
      "Quảng trường Lâm Viên – Hồ Xuân Hương, chụp ảnh và ăn tối chia tay. Dự toán 250.000đ; giữ ấm khi nhiệt độ giảm.",
      "Lâm Viên Square and Xuân Hương Lake, photos and a farewell dinner. Estimate: 250,000 VND; keep warm as the temperature drops.",
    ],
    place: "Quảng trường Lâm Viên Đà Lạt",
    category: "food",
    range: [250000, 250000],
  },
  {
    id: "bus",
    day: 19,
    start: "21:00",
    end: "07:30",
    endDay: 20,
    title: ["Trả xe, trả phòng & xe đêm về", "Return the scooter, check out & bus home"],
    description: [
      "21:00–23:59: trả xe, trả phòng dự kiến 23:00, ra bến và lên Phương Trang (2 vé × 320.000đ). Dự kiến đến TP.HCM 07:30 ngày 20. File chưa chốt giờ xe lăn bánh; cần xác nhận để không xung đột với giờ trả phòng.",
      "21:00–23:59: return the scooter, check out around 23:00, go to the station and board FUTA (2 tickets × 320,000 VND). Expected HCMC arrival at 07:30 on 20 Dec. The exact bus departure is unspecified; confirm it fits the checkout time.",
    ],
    place: "Bến xe Phương Trang Đà Lạt",
    category: "travel",
    range: [640000, 640000],
  },
  {
    id: "homecoming",
    day: 20,
    start: "07:30",
    end: "09:00",
    title: ["GrabCar về nhà & đón bé mèo", "GrabCar home & pick up the cat"],
    description: [
      "Đến bến Phương Trang Q.5, GrabCar về và đón bé mèo. Dự toán xe 50.000đ; xác nhận giờ mở cửa nhà trẻ thú cưng và dành buổi còn lại để nghỉ.",
      "Arrive at FUTA in District 5, take GrabCar home and collect the cat. Allow 50,000 VND for the ride; confirm pet-care opening hours and rest for the remainder of the day.",
    ],
    place: "Phương Trang Lê Hồng Phong TP.HCM",
    category: "travel",
    range: [50000, 50000],
  },
];

export function getActivities(): Activity[] {
  return activities;
}

export function getCalendarEvents(day: number) {
  return activities
    .filter((activity) =>
      activity.day === day ||
      (activity.endDay !== undefined && day > activity.day && day <= activity.endDay),
    )
    .map((activity) => ({
      activity,
      start: day > activity.day ? "00:00" : activity.start,
      end: activity.endDay !== undefined && day < activity.endDay ? "24:00" : activity.end,
      continuation: day > activity.day,
    }));
}

export const budgetIds = [
  "outbound-bus",
  "bus",
  "stay",
  "transport",
  "transfers",
  "food",
  "zoodoo",
  "gifts",
  "pet-care",
] as const;
export type BudgetId = (typeof budgetIds)[number];
export const budget: {
  id: BudgetId;
  name: Copy;
  detail: Copy;
  min: number;
  max: number;
}[] = [
  {
    id: "outbound-bus",
    name: ["Xe đêm lên Đà Lạt", "Outbound overnight bus"],
    detail: [
      "Đêm 16/12 · 2 vé × 320.000đ",
      "Night of 16 Dec · 2 tickets × 320,000 VND",
    ],
    min: 640000,
    max: 640000,
  },
  {
    id: "bus",
    name: ["Xe đêm về TP.HCM", "Return overnight bus"],
    detail: ["Đêm 19/12 · 2 vé × 320.000đ", "Night of 19 Dec · 2 tickets × 320,000 VND"],
    min: 640000,
    max: 640000,
  },
  {
    id: "stay",
    name: ["Hai homestay & phụ thu", "Two homestays & surcharge"],
    detail: [
      "300k lúc đến + 300k đêm 17 + 350k đêm 18 + 250k giữ phòng muộn · cần kiểm tra khoản 300k lúc đến",
      "300k on arrival + 300k for 17 Dec + 350k for 18 Dec + 250k late checkout · confirm the arrival charge",
    ],
    min: 1200000,
    max: 1200000,
  },
  {
    id: "transport",
    name: ["Xe máy & xăng", "Scooter & fuel"],
    detail: ["3 ngày × 100.000đ + 50.000đ xăng", "3 days × 100,000 VND + 50,000 VND fuel"],
    min: 350000,
    max: 350000,
  },
  {
    id: "transfers",
    name: ["GrabCar hai lượt", "Two GrabCar rides"],
    detail: ["Đi và về tại TP.HCM · 50.000đ/lượt", "HCMC departure and return · 50,000 VND each"],
    min: 100000,
    max: 100000,
  },
  {
    id: "food",
    name: ["Ăn uống & cà phê", "Food & coffee"],
    detail: ["17–19/12 · cộng các bữa ăn và cà phê trong file", "17–19 Dec · meals and coffee itemized in the workbook"],
    min: 1700000,
    max: 1700000,
  },
  {
    id: "zoodoo",
    name: ["ZooDoo & trung chuyển", "ZooDoo & shuttle"],
    detail: ["2 vé × 150k + 2 người × 2 chiều × 50k", "2 tickets × 150k + 2 people × 2 directions × 50k"],
    min: 500000,
    max: 500000,
  },
  {
    id: "gifts",
    name: ["Quà Đà Lạt", "Đà Lạt gifts"],
    detail: ["Trà atiso, mứt & hồng treo gió", "Artichoke tea, preserves & dried persimmons"],
    min: 200000,
    max: 200000,
  },
  {
    id: "pet-care",
    name: ["Nhà trẻ cho bé mèo", "Cat care"],
    detail: ["70.000đ × 3 · xác nhận cách tính ngày 16–20/12", "70,000 VND × 3 · confirm billing for 16–20 Dec"],
    min: 210000,
    max: 210000,
  },
];
export const budgetNote: Copy = [
  "Bảng chi tiết cộng được 5.540.000đ, khác bìa file ghi 6.080.000đ. Giữ nguyên các khoản đã nhập; chưa tự chia theo người hay trừ khoản có thể trùng. Giá phòng, phụ thu giữ phòng đến 23:00, nhà trẻ mèo, vé và giờ xe đều cần xác nhận. Dự phòng bên dưới là khoản thêm, không nằm trong tổng gốc.",
  "The detailed rows total 5,540,000 VND; the workbook cover says 6,080,000 VND. Entered amounts are retained without per-person allocation or removing possible duplicates. Confirm room rates, the 23:00 checkout surcharge, cat-care billing, tickets and bus times. The reserve below is extra, not part of the source total.",
];
export const budgetTarget = 6080000;
export const services = [
  {
    id: "outbound-bus",
    name: "FUTA / Phương Trang · TP.HCM → Đà Lạt",
    detail: [
      "16/12 · 23:00 → 08:00 ngày 17 · 2 vé dự kiến",
      "16 Dec · 23:00 → 08:00 on 17 Dec · 2 tentative tickets",
    ] as Copy,
    url: "https://futabus.vn/",
  },
  {
    id: "stay",
    name: "Miền Sương Khói",
    detail: [
      "Đêm 17/12 · 42 Ngô Thì Sỹ · hỏi khoản 300k lúc đến và giờ trả phòng 18/12",
      "Night of 17 Dec · 42 Ngô Thì Sỹ · confirm the 300k arrival charge and 18 Dec checkout",
    ] as Copy,
    url: homestayUrl,
  },
  {
    id: "stay-thuy-duong",
    name: "Thùy Dương Homestay",
    detail: [
      "Đêm 18/12 · 350k + dự đoán 250k giữ phòng đến 23:00 ngày 19 · xác nhận đúng cơ sở",
      "Night of 18 Dec · 350k + estimated 250k for room use until 23:00 on 19 Dec · confirm the property",
    ] as Copy,
    url: "https://www.google.com/maps/search/?api=1&query=Th%C3%B9y%20D%C6%B0%C6%A1ng%20Homestay%20%C4%90%C3%A0%20L%E1%BA%A1t",
  },
  {
    id: "zoodoo",
    name: "ZooDoo",
    detail: ["18/12 · vé + xe hai chiều từ Quảng trường Lâm Viên", "18 Dec · admission + round-trip shuttle from Lâm Viên Square"] as Copy,
    url: "https://www.google.com/maps/search/?api=1&query=ZooDoo%20Da%20Lat",
  },
  {
    id: "bus",
    name: "FUTA / Phương Trang · Đà Lạt → TP.HCM",
    detail: [
      "Đêm 19/12 → sáng 20/12 · chốt giờ xe phù hợp trả phòng 23:00",
      "Night of 19 Dec → morning of 20 Dec · confirm departure fits 23:00 checkout",
    ] as Copy,
    url: "https://futabus.vn/",
  },
  {
    id: "pet-care",
    name: "Nhà trẻ thú cưng / Cat care",
    detail: ["Tối 16 → sáng 20/12 · chốt cách tính ngày và giờ đón", "Evening of 16 → morning of 20 Dec · confirm billing and pickup hours"] as Copy,
    url: "https://www.google.com/maps/search/?api=1&query=pet%20boarding%20Ho%20Chi%20Minh%20City",
  },
] as const;
export const checklist = [
  {
    id: "book-outbound-bus",
    group: "booking",
    due: 7,
    title: [
      "Chốt 2 vé Phương Trang đêm 16/12, giờ xe & bến đón",
      "Confirm 2 FUTA tickets for 16 Dec, departure & pickup station",
    ] as Copy,
  },
  {
    id: "book-stay",
    group: "booking",
    due: 7,
    title: [
      "Chốt Miền Sương Khói, khoản 300k lúc đến & giờ trả phòng",
      "Confirm Miền Sương Khói, the 300k arrival charge & checkout",
    ] as Copy,
  },
  {
    id: "book-thuy-duong",
    group: "booking",
    due: 7,
    title: ["Chốt Thùy Dương & phụ thu giữ phòng đến 23:00 ngày 19", "Confirm Thùy Dương & the surcharge for room use until 23:00 on 19 Dec"] as Copy,
  },
  {
    id: "book-zoodoo",
    group: "booking",
    due: 10,
    title: ["Đặt ZooDoo & xe trung chuyển hai chiều", "Book ZooDoo & the round-trip shuttle"] as Copy,
  },
  {
    id: "book-pet-care",
    group: "booking",
    due: 10,
    title: ["Chốt nhà trẻ mèo, cách tính ngày & giờ đón sáng 20", "Confirm cat care, billing days & morning pickup on 20 Dec"] as Copy,
  },
  {
    id: "book-bus",
    group: "booking",
    due: 10,
    title: [
      "Chốt xe đêm 19/12, giờ trả phòng 23:00 & bến đến Q.5",
      "Confirm the 19 Dec night bus, 23:00 checkout & District 5 arrival",
    ] as Copy,
  },
  {
    id: "rental",
    group: "booking",
    due: 15,
    title: [
      "Hỏi thuê xe, kiểm tra phanh & mũ bảo hiểm",
      "Ask about rental, brakes & helmets",
    ] as Copy,
  },
  {
    id: "documents",
    group: "packing",
    due: 16,
    title: [
      "Giấy tờ tùy thân & bằng lái phù hợp",
      "ID documents & a suitable driving licence",
    ] as Copy,
  },
  {
    id: "warm",
    group: "packing",
    due: 16,
    title: [
      "Áo ấm, khăn & giày bám đường",
      "Warm layers, scarf & shoes with grip",
    ] as Copy,
  },
  {
    id: "charger",
    group: "packing",
    due: 16,
    title: [
      "Sạc, pin dự phòng, bịt mắt & nút tai cho xe đêm",
      "Charger, power bank, eye mask & earplugs for the overnight bus",
    ] as Copy,
  },
  {
    id: "medicine",
    group: "packing",
    due: 16,
    title: [
      "Son dưỡng, thuốc cá nhân & áo mưa",
      "Lip balm, personal medication & raincoat",
    ] as Copy,
  },
  {
    id: "weather",
    group: "before",
    due: 16,
    title: [
      "Xem dự báo thời tiết & điều kiện đường",
      "Check weather forecast & road conditions",
    ] as Copy,
  },
  {
    id: "pickup",
    group: "before",
    due: 16,
    title: [
      "Xác nhận GrabCar, giờ xe, nhận phòng & điểm đón",
      "Reconfirm GrabCar, bus times, check-in & pickup points",
    ] as Copy,
  },
] as const;

const knownActivityIds = getActivities().map((item) => item.id);
const knownCheckIds = checklist.map((item) => item.id);
const validIds = (allowed: readonly string[]) =>
  z
    .array(z.string().refine((value) => allowed.includes(value)))
    .max(100)
    .refine((value) => new Set(value).size === value.length);
export const stateSchema = z
  .object({
    version: z.literal(2),
    done: validIds(knownActivityIds),
    checked: validIds(knownCheckIds),
    booked: validIds(services.map((item) => item.id)),
    actual: z
      .object(
        Object.fromEntries(
          budgetIds.map((id) => [
            id,
            z.number().finite().min(0).max(1000000000).optional(),
          ]),
        ),
      )
      .strict(),
    reserve: z.number().finite().min(0).max(30),
    lang: z.enum(["vi", "en"]),
    theme: z.enum(["light", "dark"]),
  })
  .strict();
export type PlannerState = Omit<z.infer<typeof stateSchema>, "actual"> & {
  actual: Partial<Record<BudgetId, number>>;
};
export const initialState: PlannerState = {
  version: 2,
  done: [],
  checked: [],
  booked: [],
  actual: {},
  reserve: 10,
  lang: "vi",
  theme: "light",
};
export const storageKey = "dalat-december-2026-v2";
export function parseState(raw: string): PlannerState {
  return stateSchema.parse(JSON.parse(raw)) as PlannerState;
}
export function calculateBudget(
  state: Pick<PlannerState, "actual" | "reserve">,
) {
  const min = budget.reduce((sum, item) => sum + item.min, 0);
  const max = budget.reduce((sum, item) => sum + item.max, 0);
  const planned = (min + max) / 2;
  const actual = Object.values(state.actual).reduce(
    (sum, value) => sum + (value ?? 0),
    0,
  );
  const recordedPlan = budget.reduce(
    (sum, item) =>
      sum +
      (state.actual[item.id] === undefined ? 0 : (item.min + item.max) / 2),
    0,
  );
  const forecastBase = budget.reduce(
    (sum, item) => sum + (state.actual[item.id] ?? (item.min + item.max) / 2),
    0,
  );
  return {
    min,
    max,
    planned,
    total: Math.round(planned * (1 + state.reserve / 100)),
    actual,
    variance: actual - recordedPlan,
    forecast: Math.round(forecastBase * (1 + state.reserve / 100)),
    recorded: Object.keys(state.actual).length,
  };
}
export function budgetCsv(state: PlannerState): string {
  const rows = [
    state.lang === "vi"
      ? [
          "Hạng mục",
          "Dự toán thấp (VND)",
          "Dự toán cao (VND)",
          "Dự toán giữa (VND)",
          "Thực chi (VND)",
          "Chênh lệch (VND)",
        ]
      : [
          "Category",
          "Low estimate (VND)",
          "High estimate (VND)",
          "Midpoint (VND)",
          "Actual (VND)",
          "Variance (VND)",
        ],
    ...budget.map((item) => {
      const actual = state.actual[item.id];
      return [
        tr(item.name, state.lang),
        item.min,
        item.max,
        (item.min + item.max) / 2,
        actual ?? "",
        actual === undefined ? "" : actual - (item.min + item.max) / 2,
      ];
    }),
    [
      state.lang === "vi" ? "Dự phòng (%)" : "Reserve (%)",
      "",
      "",
      state.reserve,
      "",
      "",
    ],
    [
      state.lang === "vi"
        ? "Tổng dự toán gồm dự phòng (VND)"
        : "Total estimate with reserve (VND)",
      "",
      "",
      calculateBudget(state).total,
      "",
      "",
    ],
  ];
  return (
    "\uFEFF" +
    rows
      .map((row) =>
        row
          .map((cell) => '"' + String(cell).replaceAll('"', '""') + '"')
          .join(","),
      )
      .join("\r\n")
  );
}
export function tripProgress(now: Date) {
  const start = new Date(tripStart).getTime();
  const end = new Date(tripEnd).getTime();
  return Math.max(0, Math.min(1, (now.getTime() - start) / (end - start)));
}
export function countdown(now: Date) {
  const seconds = Math.max(
    0,
    Math.floor((new Date(tripStart).getTime() - now.getTime()) / 1000),
  );
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
  };
}
