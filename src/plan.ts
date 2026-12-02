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
export const tripStart = "2026-12-17T06:30:00+07:00";
export const homestayUrl =
  "https://miensuongkhoi.com/trang-chu/chi-nhanh-ngo-thi-sy";
export const days = [17, 18, 19, 20] as const;
export type TripDay = (typeof days)[number];
export const dayTitles: Record<TripDay, Copy> = {
  17: ["Chạm vào Đà Lạt", "Hello, Đà Lạt"],
  18: ["Chậm một chút, gần nhau hơn", "Slow down, stay close"],
  19: ["Một vòng qua những đồi xanh", "A little hill-side adventure"],
  20: ["Mang một chút Đà Lạt về", "Take a little Đà Lạt home"],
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
    id: "flight",
    day: 17,
    start: "06:30",
    end: "08:15",
    title: ["Bay lên thành phố sương", "Fly to the misty city"],
    description: [
      "SGN → DLI, sau đó về chỗ ở gửi hành lý. Giờ bay, phí hành lý và xe sân bay cần xác nhận.",
      "SGN → DLI, then leave luggage at the stay. Confirm flight times, baggage and airport transfer.",
    ],
    place: "Sân bay Liên Khương",
    category: "travel",
    range: [2400000, 2700000],
  },
  {
    id: "breakfast1",
    day: 17,
    start: "08:45",
    end: "10:30",
    title: ["Bánh căn nóng & cà phê sáng", "Warm bánh căn & morning coffee"],
    description: [
      "Chọn một quán gần chỗ ở; bánh căn Nhà Chung là phương án dự kiến. Không cần vội.",
      "Pick a place near the stay; Nhà Chung bánh căn is a tentative option. No rush.",
    ],
    place: "Bánh căn Nhà Chung Đà Lạt",
    category: "food",
  },
  {
    id: "lunch1",
    day: 17,
    start: "11:30",
    end: "13:00",
    title: ["Một bữa cơm niêu", "A clay-pot rice lunch"],
    description: [
      "Cơm niêu Như Ngọc hoặc quán thuận đường. Chọn một nơi, không chạy vòng.",
      "Như Ngọc or somewhere along the way. One stop is plenty.",
    ],
    place: "Cơm niêu Như Ngọc Đà Lạt",
    category: "food",
  },
  {
    id: "checkin",
    day: 17,
    start: "14:00",
    end: "17:00",
    title: ["Nhận phòng. Mèo cũng cần ngủ.", "Check in. Cats need naps, too."],
    description: [
      "Miền Sương Khói, chi nhánh Ngô Thì Sỹ. Nghỉ bù giấc, chụp vài tấm ảnh. Giờ nhận phòng và view cần hỏi trực tiếp.",
      "Miền Sương Khói, Ngô Thì Sỹ branch. Nap and take a few pictures. Confirm check-in time and room views directly.",
    ],
    place: "Miền Sương Khói Ngô Thì Sỹ Đà Lạt",
    category: "rest",
  },
  {
    id: "dinner1",
    day: 17,
    start: "18:30",
    end: "21:00",
    title: ["Lẩu gà lá é & một vòng hồ", "Chicken hotpot & a lake stroll"],
    description: [
      "Tao Ngộ hoặc lẩu bò Ba Toa. Nếu còn sức, đi dạo Hồ Xuân Hương và uống sữa đậu nóng.",
      "Tao Ngộ or Ba Toa beef hotpot. If you feel like it, stroll around Xuân Hương Lake with warm soy milk.",
    ],
    place: "Hồ Xuân Hương Đà Lạt",
    category: "food",
  },
  {
    id: "clouds",
    day: 18,
    start: "05:15",
    end: "07:30",
    title: [
      "Săn mây? Tùy độ tỉnh của mèo.",
      "Cloud chasing? Only if the cat is awake.",
    ],
    description: [
      "Cầu Đất là lựa chọn thêm, không bắt buộc. Bỏ qua nếu thiếu ngủ, mưa hoặc đường sương dày. Xác nhận điểm ngắm và cách đi an toàn.",
      "Cầu Đất is optional. Skip if tired, rainy or fog makes roads unsafe. Confirm the viewpoint and safe transport.",
    ],
    place: "Đồi chè Cầu Đất Đà Lạt",
    category: "explore",
    optional: true,
  },
  {
    id: "coffee2",
    day: 18,
    start: "08:30",
    end: "11:00",
    title: [
      "Ăn sáng rồi ngồi cà phê thật lâu",
      "Breakfast, then a very long coffee",
    ],
    description: [
      "Ăn gần chỗ ở rồi chọn một quán yên tĩnh. Túi Mơ To là phương án, không cần ghé nhiều quán.",
      "Breakfast near the stay, then pick one quiet café. Túi Mơ To is an option; no café hopping needed.",
    ],
    place: "Tiệm cà phê Túi Mơ To Đà Lạt",
    category: "food",
  },
  {
    id: "nap2",
    day: 18,
    start: "12:00",
    end: "15:30",
    title: [
      "Ăn trưa & sạc lại hai cục pin",
      "Lunch & recharge two little batteries",
    ],
    description: [
      "Ăn trưa, về phòng nghỉ. Khoảng này để trống cho hai đứa.",
      "Lunch, then back for a nap. This time belongs to the two of you.",
    ],
    place: "Miền Sương Khói Ngô Thì Sỹ Đà Lạt",
    category: "rest",
  },
  {
    id: "lake",
    day: 18,
    start: "16:00",
    end: "18:00",
    title: ["Chiều bên hồ Tuyền Lâm", "An afternoon at Tuyền Lâm Lake"],
    description: [
      "Đi dạo ven hồ. Thiền viện là lựa chọn nếu còn mở cửa; SUP chỉ khi thời tiết và đơn vị tổ chức phù hợp.",
      "A lakeside walk. Visit the monastery if still open; SUP only with suitable weather and a safe operator.",
    ],
    place: "Hồ Tuyền Lâm Đà Lạt",
    category: "explore",
  },
  {
    id: "bbq",
    day: 18,
    start: "19:00",
    end: "21:00",
    title: ["BBQ: nhiệm vụ của chiếc bụng", "BBQ: a mission for the tummy"],
    description: [
      "Chọn một quán nướng thuận đường, hỏi giờ và đặt bàn nếu cần. Trời mưa thì ăn trong nhà.",
      "Pick a convenient grill, confirm hours and reserve if needed. Eat indoors if it rains.",
    ],
    place: "Nướng Ngói Cu Đức Đà Lạt",
    category: "food",
  },
  {
    id: "breakfast3",
    day: 19,
    start: "08:00",
    end: "09:00",
    title: ["Một buổi sáng không báo thức", "A morning without an alarm"],
    description: [
      "Ăn sáng ở chỗ ở hoặc một quán gần đó.",
      "Breakfast at the stay or a nearby place.",
    ],
    place: "Miền Sương Khói Ngô Thì Sỹ Đà Lạt",
    category: "food",
  },
  {
    id: "tanung",
    day: 19,
    start: "09:30",
    end: "12:00",
    title: ["Tà Nung & những đồi xanh", "Tà Nung & green hills"],
    description: [
      "Chọn Mê Linh Coffee Garden hoặc Cao Nguyên Hoa, không cần cả hai. Không chạy đèo khi mưa, sương dày hay chưa quen xe.",
      "Choose Mê Linh Coffee Garden OR Cao Nguyên Hoa. Avoid riding passes in rain, thick fog or on an unfamiliar bike.",
    ],
    place: "Mê Linh Coffee Garden Đà Lạt",
    category: "explore",
  },
  {
    id: "nap3",
    day: 19,
    start: "13:00",
    end: "16:00",
    title: ["Cơm lam, rồi về tổ mèo", "Bamboo rice, then back to the cat nest"],
    description: [
      "Ăn trưa trên đường về, nghỉ tại phòng. Có thể bỏ chuyến Tà Nung và ở gần trung tâm nếu thời tiết xấu.",
      "Lunch on the way back, then rest. Skip Tà Nung and stay near the centre in bad weather.",
    ],
    place: "Miền Sương Khói Ngô Thì Sỹ Đà Lạt",
    category: "rest",
  },
  {
    id: "station",
    day: 19,
    start: "16:30",
    end: "17:30",
    title: ["Một tấm ảnh ở ga cũ", "A photo at the old station"],
    description: [
      "Ga Đà Lạt là lựa chọn thêm; kiểm tra giờ mở cửa. Nếu mệt, đổi thành cà phê gần chỗ ở.",
      "Đà Lạt Railway Station is optional; check opening hours. Swap for a nearby coffee if tired.",
    ],
    place: "Ga Đà Lạt",
    category: "explore",
    optional: true,
  },
  {
    id: "square",
    day: 19,
    start: "18:30",
    end: "21:00",
    title: ["Ăn nhẹ & phố lên đèn", "A light dinner & city lights"],
    description: [
      "Nem nướng hoặc bánh tráng nướng, rồi Quảng trường Lâm Viên. Festival Hoa chưa xác nhận lịch: không coi là hoạt động đã chốt.",
      "Grilled rolls or rice-paper pizza, then Lâm Viên Square. Flower Festival dates are unconfirmed: not a confirmed event.",
    ],
    place: "Quảng trường Lâm Viên Đà Lạt",
    category: "food",
  },
  {
    id: "breakfast4",
    day: 20,
    start: "07:30",
    end: "09:30",
    title: [
      "Cà phê chia tay, chưa muốn về",
      "Goodbye coffee, not quite ready to leave",
    ],
    description: [
      "Ngủ thêm một chút, ăn sáng và tận hưởng buổi cuối cùng.",
      "Sleep a little longer, have breakfast and enjoy the last morning.",
    ],
    place: "Miền Sương Khói Ngô Thì Sỹ Đà Lạt",
    category: "food",
  },
  {
    id: "checkout",
    day: 20,
    start: "10:00",
    end: "11:30",
    title: ["Trả phòng & gửi hành lý", "Check out & store luggage"],
    description: [
      "Giờ trả phòng dự kiến trước 12:00. Hỏi chỗ giữ hành lý và điểm đón xe trung chuyển.",
      "Tentative checkout before noon. Confirm luggage storage and shuttle pickup.",
    ],
    place: "Miền Sương Khói Ngô Thì Sỹ Đà Lạt",
    category: "travel",
  },
  {
    id: "gifts",
    day: 20,
    start: "12:00",
    end: "14:00",
    title: [
      "Mua quà cho người, đồ ăn cho mèo",
      "Gifts for humans, snacks for the cat",
    ],
    description: [
      "Ăn trưa, mua hồng treo gió, trà atiso hoặc cà phê. Dâu tươi cần tính thời gian bảo quản.",
      "Lunch, then dried persimmons, artichoke tea or coffee. Consider storage time for fresh strawberries.",
    ],
    place: "Chợ Đà Lạt",
    category: "food",
  },
];

export function getActivities(returnMode: "afternoon" | "night"): Activity[] {
  const night = returnMode === "night";
  return [
    ...activities,
    ...(night
      ? [
          {
            id: "extra-coffee",
            day: 20 as const,
            start: "15:00",
            end: "20:30",
            title: [
              "Thêm một chiều thuộc về hai đứa",
              "One more afternoon for the two of you",
            ] as Copy,
            description: [
              "Cà phê, ăn tối nhẹ. Hỏi nơi giữ hành lý sau trả phòng; xe đêm về sáng thứ Hai.",
              "Coffee and a light dinner. Confirm luggage storage after checkout; the night bus arrives Monday morning.",
            ] as Copy,
            place: "Trung tâm Đà Lạt",
            category: "rest" as const,
          },
        ]
      : []),
    {
      id: "shuttle",
      day: 20,
      start: night ? "21:30" : "14:30",
      end: night ? "22:00" : "15:00",
      title: ["Trung chuyển ra bến xe", "Shuttle to the bus station"],
      description: [
        "FUTA cần xác nhận phạm vi đón chi nhánh Ngô Thì Sỹ, điểm hẹn và thời gian. Chưa coi trung chuyển tận nơi là được đảm bảo.",
        "Confirm whether FUTA serves the Ngô Thì Sỹ branch, pickup point and time. Door-to-door pickup is not guaranteed.",
      ],
      place: "Bến xe liên tỉnh Đà Lạt",
      category: "travel",
    },
    {
      id: "bus",
      day: 20,
      start: night ? "22:30" : "15:30",
      end: night ? "06:00" : "22:30",
      endDay: night ? 21 : 20,
      title: ["Phương Trang về TP.HCM", "FUTA bus back to HCMC"],
      description: [
        "Giờ chạy, bến đến, giá vé và thời gian di chuyển cần xác nhận trực tiếp với FUTA. Phương án đang chọn chưa phải vé đã đặt.",
        "Confirm departure, arrival station, fare and travel time directly with FUTA. This selection is not a booking.",
      ],
      place: "FUTA Đà Lạt",
      category: "travel",
      range: [580000, 720000],
    },
  ];
}

export const budgetIds = [
  "flight",
  "bus",
  "stay",
  "transport",
  "food",
  "gifts",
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
    id: "flight",
    name: ["Vé máy bay", "Outbound flights"],
    detail: [
      "2 vé · thuế phí dự kiến · 7 kg xách tay",
      "2 tickets · estimated taxes · 7 kg cabin bags",
    ],
    min: 2500000,
    max: 2500000,
  },
  {
    id: "bus",
    name: ["Xe Phương Trang", "FUTA return bus"],
    detail: ["2 vé · cần xác nhận loại xe", "2 tickets · confirm vehicle type"],
    min: 640000,
    max: 640000,
  },
  {
    id: "stay",
    name: ["Miền Sương Khói", "Miền Sương Khói stay"],
    detail: ["3 đêm · chi nhánh Ngô Thì Sỹ", "3 nights · Ngô Thì Sỹ branch"],
    min: 2700000,
    max: 4200000,
  },
  {
    id: "transport",
    name: ["Đi lại tại Đà Lạt", "Local transport"],
    detail: ["Sân bay + thuê xe + xăng", "Airport transfer + rental + fuel"],
    min: 950000,
    max: 950000,
  },
  {
    id: "food",
    name: ["Ăn uống & cà phê", "Food & coffee"],
    detail: ["4 ngày · cho hai người", "4 days · for two"],
    min: 3200000,
    max: 4400000,
  },
  {
    id: "gifts",
    name: ["Tham quan & quà", "Admission & gifts"],
    detail: ["Vé vào cổng và đặc sản", "Admission and local treats"],
    min: 1000000,
    max: 1500000,
  },
];
export const services = [
  {
    id: "flight",
    name: "Vietjet Air",
    detail: [
      "17/12 · SGN → DLI · chuyến sáng dự kiến",
      "17 Dec · SGN → DLI · tentative morning flight",
    ] as Copy,
    url: "https://www.vietjetair.com/",
  },
  {
    id: "stay",
    name: "Miền Sương Khói",
    detail: [
      "17–20/12 · 3 đêm · chi nhánh Ngô Thì Sỹ",
      "17–20 Dec · 3 nights · Ngô Thì Sỹ branch",
    ] as Copy,
    url: homestayUrl,
  },
  {
    id: "bus",
    name: "FUTA / Phương Trang",
    detail: [
      "20/12 · Đà Lạt → TP.HCM · bến đến cần xác nhận",
      "20 Dec · Đà Lạt → HCMC · confirm arrival station",
    ] as Copy,
    url: "https://futabus.vn/",
  },
] as const;
export const checklist = [
  {
    id: "book-flight",
    group: "booking",
    due: 7,
    title: [
      "Chốt vé bay, thuế phí và hành lý",
      "Confirm flight, total fare and baggage",
    ] as Copy,
  },
  {
    id: "book-stay",
    group: "booking",
    due: 7,
    title: [
      "Hỏi giá phòng, view & gửi hành lý sớm",
      "Confirm room rate, view & early luggage storage",
    ] as Copy,
  },
  {
    id: "book-bus",
    group: "booking",
    due: 10,
    title: [
      "Chốt xe về, bến đến & phạm vi trung chuyển",
      "Confirm return bus, arrival station & shuttle coverage",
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
      "Sạc, pin dự phòng đúng quy định bay",
      "Charger & airline-compliant power bank",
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
      "Xác nhận giờ bay, nhận phòng & điểm đón",
      "Reconfirm flight, check-in & pickup points",
    ] as Copy,
  },
] as const;

const knownActivityIds = getActivities("night").map((item) => item.id);
const knownCheckIds = checklist.map((item) => item.id);
const validIds = (allowed: readonly string[]) =>
  z
    .array(z.string().refine((value) => allowed.includes(value)))
    .max(100)
    .refine((value) => new Set(value).size === value.length);
export const stateSchema = z
  .object({
    version: z.literal(1),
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
    returnMode: z.enum(["afternoon", "night"]),
    lang: z.enum(["vi", "en"]),
    theme: z.enum(["light", "dark"]),
  })
  .strict();
export type PlannerState = Omit<z.infer<typeof stateSchema>, "actual"> & {
  actual: Partial<Record<BudgetId, number>>;
};
export const initialState: PlannerState = {
  version: 1,
  done: [],
  checked: [],
  booked: [],
  actual: {},
  reserve: 10,
  returnMode: "afternoon",
  lang: "vi",
  theme: "light",
};
export const storageKey = "dalat-december-2026-v1";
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
export function tripProgress(now: Date, mode: PlannerState["returnMode"]) {
  const start = new Date(tripStart).getTime();
  const end = new Date(
    mode === "night"
      ? "2026-12-21T06:00:00+07:00"
      : "2026-12-20T22:30:00+07:00",
  ).getTime();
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
