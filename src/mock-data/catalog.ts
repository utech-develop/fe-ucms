/**
 * Sample catalogue shown on the public pages: tours, destinations, travel
 * operators and guide posts. There is no backend yet; features import these
 * arrays directly. Data only, no app imports.
 */
export type MockDeparture = { date: string; seatsLeft: number; pricePerAdult?: number };

export type MockTour = {
  id: string;
  name: string;
  /** Province shown on cards. */
  destination: string;
  destinationId: string;
  category: string;
  departureFrom: string;
  transport?: string;
  operatorId: string;
  durationDays: number;
  pricePerAdult: number;
  pricePerChild: number;
  summary: string;
  cancellationPolicy?: "standardPolicy";
  itinerary?: { title: string; entries: { time: string; text: string }[] }[];
  included?: string[];
  excluded?: string[];
  departures: MockDeparture[];
};

export type MockDestination = { id: string; name: string; area: string };

export type MockOperator = {
  id: string;
  name: string;
  shortName: string;
  city: string;
  licenceVerified: boolean;
  brandColor: string;
};

export type MockPost = {
  id: string;
  title: string;
  destinationId: string;
  category: string;
  publishedAt: string;
  readingMinutes: number;
  summary: string;
};

/** Most booked first. */
export const destinations: MockDestination[] = [
  { id: "halong", name: "Hạ Long", area: "Quảng Ninh" },
  { id: "sapa", name: "Sa Pa", area: "Lào Cai" },
  { id: "hoian", name: "Hội An", area: "Quảng Nam" },
  { id: "dalat", name: "Đà Lạt", area: "Lâm Đồng" },
  { id: "phuquoc", name: "Phú Quốc", area: "Kiên Giang" },
  { id: "hanoi", name: "Hà Nội", area: "Hà Nội" },
  { id: "ninhbinh", name: "Ninh Bình", area: "Ninh Bình" },
  { id: "hue", name: "Huế", area: "Thừa Thiên Huế" },
  { id: "cantho", name: "Cần Thơ", area: "Cần Thơ" },
  { id: "hagiang", name: "Hà Giang", area: "Hà Giang" },
];

export const operators: MockOperator[] = [
  {
    id: "xanh",
    name: "Du lịch Xanh Travel",
    shortName: "XT",
    city: "Hà Nội",
    licenceVerified: true,
    brandColor: "#12623F",
  },
  {
    id: "may",
    name: "Lữ hành Mây Trắng",
    shortName: "MT",
    city: "Lào Cai",
    licenceVerified: true,
    brandColor: "#2F6FA8",
  },
  {
    id: "song",
    name: "Sóng Biển Tours",
    shortName: "SB",
    city: "TP. Hồ Chí Minh",
    licenceVerified: true,
    brandColor: "#0F7A73",
  },
  {
    id: "phuongnam",
    name: "Hành trình Phương Nam",
    shortName: "PN",
    city: "Đà Nẵng",
    licenceVerified: true,
    brandColor: "#9A6416",
  },
];

export const posts: MockPost[] = [
  {
    id: "mua-lua-sapa",
    title: "Mùa lúa chín Sa Pa: đi tháng nào, ở bản nào",
    destinationId: "sapa",
    category: "Mùa đẹp",
    publishedAt: "2026-12-05",
    readingMinutes: 6,
    summary:
      "Lúa ở Lao Chải, Tả Van chín vàng từ giữa tháng 9 đến đầu tháng 10. Đây là mấy điều nên biết trước khi đặt tour.",
  },
  {
    id: "an-gi-hoian",
    title: "Ăn gì ở Hội An ngoài cao lầu và bánh mì",
    destinationId: "hoian",
    category: "Ẩm thực",
    publishedAt: "2026-12-02",
    readingMinutes: 5,
    summary: "Cơm gà, bánh bao bánh vạc, chè bắp Cẩm Nam… và giờ nào quán mở để không đi hụt.",
  },
  {
    id: "du-thuyen-halong",
    title: "Chọn du thuyền Hạ Long: vịnh Hạ Long hay Lan Hạ?",
    destinationId: "halong",
    category: "Kinh nghiệm",
    publishedAt: "2026-11-28",
    readingMinutes: 7,
    summary: "Lan Hạ vắng hơn, nước trong hơn nhưng đi xa hơn. So sánh hai tuyến để chọn tour phù hợp.",
  },
  {
    id: "phuquoc-mua-kho",
    title: "Phú Quốc mùa khô: từ tháng 11 đến tháng 4",
    destinationId: "phuquoc",
    category: "Mùa đẹp",
    publishedAt: "2026-11-24",
    readingMinutes: 4,
    summary: "Biển êm, trời trong, đúng mùa lặn ngắm san hô ở Nam đảo.",
  },
];

export const tours: MockTour[] = [
  {
    id: "t-halong",
    cancellationPolicy: "standardPolicy",
    itinerary: [
      {
        title: "Hà Nội – Vịnh Hạ Long",
        entries: [
          {
            time: "07:30",
            text: "Đón khách tại phố cổ",
          },
          {
            time: "11:30",
            text: "Lên du thuyền, ăn trưa",
          },
          {
            time: "14:30",
            text: "Hang Sửng Sốt, chèo kayak",
          },
          {
            time: "19:00",
            text: "Ăn tối, câu mực đêm",
          },
        ],
      },
      {
        title: "Vịnh Lan Hạ – Hà Nội",
        entries: [
          {
            time: "06:00",
            text: "Tập thái cực quyền trên boong",
          },
          {
            time: "08:00",
            text: "Làng chài Cửa Vạn",
          },
          {
            time: "11:00",
            text: "Trả phòng, ăn trưa sớm",
          },
          {
            time: "17:30",
            text: "Về đến Hà Nội",
          },
        ],
      },
    ],
    included: [
      "Xe limousine 2 chiều",
      "Cabin đôi có ban công",
      "4 bữa ăn trên tàu",
      "Vé tham quan, kayak",
      "Hướng dẫn viên tiếng Việt",
    ],
    excluded: ["Đồ uống gọi thêm", "Chi phí cá nhân", "Phụ thu phòng đơn 1.200.000đ"],
    transport: "Xe limousine + du thuyền",
    name: "Hạ Long 2 ngày 1 đêm, ngủ du thuyền 5 sao",
    destination: "Quảng Ninh",
    destinationId: "halong",
    category: "Nghỉ dưỡng",
    departureFrom: "Hà Nội",
    operatorId: "xanh",
    durationDays: 2,
    pricePerAdult: 3_290_000,
    pricePerChild: 2_490_000,
    summary: "Du thuyền qua hang Sửng Sốt, chèo kayak, câu mực đêm và ngủ trên vịnh.",
    departures: [
      { date: "2026-12-12", seatsLeft: 6 },
      { date: "2026-12-19", seatsLeft: 2 },
      { date: "2026-12-26", seatsLeft: 14, pricePerAdult: 3490000 },
      { date: "2027-01-09", seatsLeft: 20 },
    ],
  },
  {
    id: "t-sapa",
    cancellationPolicy: "standardPolicy",
    itinerary: [
      {
        title: "Hà Nội – Sa Pa",
        entries: [
          {
            time: "21:30",
            text: "Xe giường nằm rời Hà Nội",
          },
          {
            time: "05:30",
            text: "Đến Sa Pa, nghỉ ngơi",
          },
        ],
      },
      {
        title: "Fansipan – bản Cát Cát",
        entries: [
          {
            time: "08:00",
            text: "Cáp treo Fansipan",
          },
          {
            time: "14:00",
            text: "Đi bộ bản Cát Cát",
          },
          {
            time: "19:00",
            text: "Chợ đêm Sa Pa",
          },
        ],
      },
      {
        title: "Lao Chải – Tả Van – Hà Nội",
        entries: [
          {
            time: "08:00",
            text: "Trekking 9 km qua ruộng bậc thang",
          },
          {
            time: "12:30",
            text: "Ăn trưa nhà dân",
          },
          {
            time: "16:00",
            text: "Xe về Hà Nội",
          },
        ],
      },
    ],
    included: ["Xe giường nằm 2 chiều", "2 đêm khách sạn 3 sao", "Hướng dẫn viên người Mông", "Ăn theo chương trình"],
    excluded: ["Vé cáp treo Fansipan 750.000đ", "Chi phí cá nhân"],
    transport: "Xe giường nằm",
    name: "Sa Pa 3 ngày: bản Cát Cát, Fansipan, ruộng bậc thang",
    destination: "Lào Cai",
    destinationId: "sapa",
    category: "Khám phá",
    departureFrom: "Hà Nội",
    operatorId: "may",
    durationDays: 3,
    pricePerAdult: 2_890_000,
    pricePerChild: 2_190_000,
    summary: "Cáp treo lên đỉnh Fansipan, đi bộ qua bản Cát Cát và ruộng bậc thang Lao Chải, Tả Van.",
    departures: [
      { date: "2026-12-11", seatsLeft: 9 },
      { date: "2026-12-18", seatsLeft: 0 },
      { date: "2027-01-01", seatsLeft: 4, pricePerAdult: 3190000 },
      { date: "2027-01-15", seatsLeft: 22 },
    ],
  },
  {
    id: "t-phuquoc",
    cancellationPolicy: "standardPolicy",
    itinerary: [
      {
        title: "Đón sân bay – Nam đảo",
        entries: [
          {
            time: "10:00",
            text: "Đón sân bay Phú Quốc",
          },
          {
            time: "16:00",
            text: "Hoàng hôn Dinh Cậu",
          },
        ],
      },
      {
        title: "Cano 4 đảo",
        entries: [
          {
            time: "08:00",
            text: "Cano ra Hòn Móng Tay, Gầm Ghì",
          },
          {
            time: "11:00",
            text: "Lặn ngắm san hô",
          },
          {
            time: "15:00",
            text: "Cáp treo Hòn Thơm",
          },
        ],
      },
      {
        title: "Bãi Sao – tiễn",
        entries: [
          {
            time: "08:00",
            text: "Tắm biển Bãi Sao",
          },
          {
            time: "12:00",
            text: "Tiễn sân bay",
          },
        ],
      },
    ],
    included: ["2 đêm resort 4 sao", "Cano, đồ lặn", "Vé cáp treo", "Ăn theo chương trình"],
    excluded: ["Vé máy bay", "Chi phí cá nhân"],
    transport: "Xe du lịch + cano",
    name: "Phú Quốc 3 ngày: cáp treo Hòn Thơm, lặn ngắm san hô",
    destination: "Kiên Giang",
    destinationId: "phuquoc",
    category: "Biển đảo",
    departureFrom: "Phú Quốc",
    operatorId: "song",
    durationDays: 3,
    pricePerAdult: 3_890_000,
    pricePerChild: 2_690_000,
    summary: "Cano 4 đảo, lặn ngắm san hô, cáp treo vượt biển Hòn Thơm, hoàng hôn Dinh Cậu.",
    departures: [
      { date: "2026-12-13", seatsLeft: 8 },
      { date: "2026-12-20", seatsLeft: 11 },
      { date: "2026-12-30", seatsLeft: 1, pricePerAdult: 4290000 },
      { date: "2027-01-10", seatsLeft: 24, pricePerAdult: 3690000 },
    ],
  },
  {
    id: "t-danang",
    cancellationPolicy: "standardPolicy",
    itinerary: [
      {
        title: "Đón sân bay – Sơn Trà",
        entries: [
          {
            time: "10:00",
            text: "Đón tại sân bay Đà Nẵng",
          },
          {
            time: "15:00",
            text: "Chùa Linh Ứng, bán đảo Sơn Trà",
          },
        ],
      },
      {
        title: "Bà Nà Hills",
        entries: [
          {
            time: "08:00",
            text: "Cáp treo, Cầu Vàng",
          },
          {
            time: "17:00",
            text: "Về khách sạn",
          },
        ],
      },
      {
        title: "Hội An",
        entries: [
          {
            time: "09:00",
            text: "Làng gốm Thanh Hà",
          },
          {
            time: "16:00",
            text: "Phố cổ, thả đèn hoa đăng",
          },
        ],
      },
      {
        title: "Mỹ Khê – tiễn sân bay",
        entries: [
          {
            time: "08:00",
            text: "Tắm biển Mỹ Khê",
          },
          {
            time: "12:00",
            text: "Tiễn sân bay",
          },
        ],
      },
    ],
    included: ["3 đêm khách sạn 4 sao", "Vé Bà Nà, vé phố cổ", "Ăn sáng và 5 bữa chính", "Hướng dẫn viên"],
    excluded: ["Vé máy bay", "Đồ uống"],
    transport: "Xe du lịch 16–45 chỗ",
    name: "Đà Nẵng – Hội An – Bà Nà 4 ngày 3 đêm",
    destination: "Đà Nẵng",
    destinationId: "hoian",
    category: "Văn hoá",
    departureFrom: "Đà Nẵng",
    operatorId: "phuongnam",
    durationDays: 4,
    pricePerAdult: 4_590_000,
    pricePerChild: 3_290_000,
    summary: "Cầu Vàng Bà Nà, phố cổ Hội An về đêm, làng gốm Thanh Hà, bãi biển Mỹ Khê.",
    departures: [
      { date: "2026-12-14", seatsLeft: 12 },
      { date: "2026-12-21", seatsLeft: 5 },
      { date: "2027-01-04", seatsLeft: 18, pricePerAdult: 4390000 },
    ],
  },
  {
    id: "t-dalat",
    cancellationPolicy: "standardPolicy",
    itinerary: [
      {
        title: "TP. HCM – Đà Lạt",
        entries: [
          {
            time: "22:00",
            text: "Xe rời TP. HCM",
          },
          {
            time: "06:00",
            text: "Đến Đà Lạt, ăn sáng",
          },
        ],
      },
      {
        title: "Cầu Đất – Tuyền Lâm",
        entries: [
          {
            time: "08:00",
            text: "Đồi chè Cầu Đất",
          },
          {
            time: "14:00",
            text: "Thiền viện Trúc Lâm, hồ Tuyền Lâm",
          },
          {
            time: "19:00",
            text: "Chợ đêm",
          },
        ],
      },
      {
        title: "Thung lũng Tình Yêu – về",
        entries: [
          {
            time: "08:00",
            text: "Thung lũng Tình Yêu",
          },
          {
            time: "13:00",
            text: "Xe về TP. HCM",
          },
        ],
      },
    ],
    included: ["Xe giường nằm 2 chiều", "2 đêm khách sạn 3 sao", "Vé tham quan", "Hướng dẫn viên"],
    excluded: ["Bữa tối tự túc", "Chi phí cá nhân"],
    transport: "Xe giường nằm",
    name: "Đà Lạt 3 ngày: đồi chè Cầu Đất, hồ Tuyền Lâm",
    destination: "Lâm Đồng",
    destinationId: "dalat",
    category: "Nghỉ dưỡng",
    departureFrom: "TP. Hồ Chí Minh",
    operatorId: "song",
    durationDays: 3,
    pricePerAdult: 2_490_000,
    pricePerChild: 1_890_000,
    summary: "Đồi chè Cầu Đất, thiền viện Trúc Lâm bên hồ Tuyền Lâm, chợ đêm Đà Lạt.",
    departures: [
      { date: "2026-12-17", seatsLeft: 16 },
      { date: "2026-12-24", seatsLeft: 3, pricePerAdult: 2790000 },
      { date: "2027-01-07", seatsLeft: 20 },
    ],
  },
  {
    id: "t-hanoi",
    cancellationPolicy: "standardPolicy",
    itinerary: [
      {
        title: "Một ngày ở Hà Nội",
        entries: [
          {
            time: "07:30",
            text: "Đón khách tại phố cổ",
          },
          {
            time: "08:15",
            text: "Lăng Chủ tịch Hồ Chí Minh",
          },
          {
            time: "09:40",
            text: "Văn Miếu – Quốc Tử Giám",
          },
          {
            time: "11:30",
            text: "Ăn trưa phố cổ",
          },
          {
            time: "14:00",
            text: "Hoàng thành Thăng Long",
          },
          {
            time: "17:30",
            text: "Trả khách",
          },
        ],
      },
    ],
    included: ["Xe du lịch", "Vé tham quan", "Bữa trưa", "Hướng dẫn viên"],
    excluded: ["Đồ uống", "Chi phí cá nhân"],
    transport: "Xe du lịch",
    name: "City tour Hà Nội 1 ngày: Lăng Bác, Văn Miếu, phố cổ",
    destination: "Hà Nội",
    destinationId: "hanoi",
    category: "Văn hoá",
    departureFrom: "Hà Nội",
    operatorId: "xanh",
    durationDays: 1,
    pricePerAdult: 890_000,
    pricePerChild: 590_000,
    summary: "Lăng Chủ tịch Hồ Chí Minh, Văn Miếu – Quốc Tử Giám, Hoàng thành Thăng Long, ăn trưa phố cổ.",
    departures: [
      { date: "2026-12-10", seatsLeft: 18 },
      { date: "2026-12-12", seatsLeft: 4 },
      { date: "2026-12-13", seatsLeft: 26 },
      { date: "2026-12-19", seatsLeft: 30 },
    ],
  },
  {
    id: "t-ninhbinh",
    name: "Ninh Bình 1 ngày: Tràng An – Hang Múa",
    destination: "Ninh Bình",
    destinationId: "ninhbinh",
    category: "Văn hoá",
    departureFrom: "Hà Nội",
    operatorId: "xanh",
    durationDays: 1,
    pricePerAdult: 1_190_000,
    pricePerChild: 790_000,
    summary: "Đi thuyền Tràng An, leo Hang Múa ngắm toàn cảnh Tam Cốc.",
    departures: [
      { date: "2027-01-03", seatsLeft: 20 },
      { date: "2027-01-17", seatsLeft: 25 },
    ],
  },
  {
    id: "t-hue",
    name: "Huế 2 ngày: Đại Nội và lăng tẩm",
    destination: "Thừa Thiên Huế",
    destinationId: "hue",
    category: "Văn hoá",
    departureFrom: "Huế",
    operatorId: "phuongnam",
    durationDays: 2,
    pricePerAdult: 2_190_000,
    pricePerChild: 1_490_000,
    summary: "Đại Nội, lăng Khải Định, nghe ca Huế trên sông Hương.",
    departures: [
      { date: "2027-01-05", seatsLeft: 10 },
      { date: "2027-01-19", seatsLeft: 16 },
    ],
  },
  {
    id: "t-mientay",
    name: "Miền Tây 2 ngày: chợ nổi Cái Răng",
    destination: "Cần Thơ",
    destinationId: "cantho",
    category: "Khám phá",
    departureFrom: "TP. Hồ Chí Minh",
    operatorId: "song",
    durationDays: 2,
    pricePerAdult: 1_890_000,
    pricePerChild: 1_290_000,
    summary: "Chợ nổi Cái Răng lúc sáng sớm, vườn trái cây, đờn ca tài tử.",
    departures: [
      { date: "2027-01-08", seatsLeft: 14 },
      { date: "2027-01-22", seatsLeft: 18 },
    ],
  },
  {
    id: "t-hagiang",
    name: "Hà Giang 4 ngày: cung đường Mã Pí Lèng",
    destination: "Hà Giang",
    destinationId: "hagiang",
    category: "Khám phá",
    departureFrom: "Hà Nội",
    operatorId: "may",
    durationDays: 4,
    pricePerAdult: 4_290_000,
    pricePerChild: 2_990_000,
    summary: "Đèo Mã Pí Lèng, sông Nho Quế, cột cờ Lũng Cú, phố cổ Đồng Văn.",
    departures: [
      { date: "2027-01-10", seatsLeft: 3 },
      { date: "2027-01-24", seatsLeft: 12 },
    ],
  },
];
