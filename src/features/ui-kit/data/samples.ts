/**
 * Sample content for the component catalogue only, taken from the Ovenote
 * prototype. Like mock data, this is not UI copy, so it is not in the locale files.
 */
export const SAMPLE = {
  tourTitle: "Hạ Long 2 ngày 1 đêm, ngủ du thuyền 5 sao",
  tourType: "Nghỉ dưỡng",
  meta: ["2 ngày 1 đêm", "Khởi hành từ Hà Nội", "Xe limousine + du thuyền"],
  operator: { name: "Du lịch Xanh Travel", short: "XT", color: "#12623F" },
  verified: "Đã xác minh giấy phép lữ hành",
  destination: { name: "Hạ Long", subtitle: "1 tour · Quảng Ninh" },
  facts: [
    { label: "Thời gian", value: "2 ngày 1 đêm" },
    { label: "Khởi hành từ", value: "Hà Nội" },
    { label: "Phương tiện", value: "Xe limousine + du thuyền" },
    { label: "Loại tour", value: "Nghỉ dưỡng" },
  ],
  summary: [
    { label: "Khởi hành", value: "T7, 12/12/2026" },
    { label: "Người lớn", value: "2 × 3.290.000 ₫" },
    { label: "Đơn vị", value: "Du lịch Xanh Travel" },
  ],
  itinerary: [
    {
      title: "Ngày 1: Hà Nội – Vịnh Hạ Long",
      entries: [
        { time: "07:30", text: "Đón khách tại phố cổ" },
        { time: "11:30", text: "Lên du thuyền, ăn trưa" },
      ],
    },
    { title: "Ngày 2: Vịnh Lan Hạ – Hà Nội", entries: [{ time: "17:30", text: "Về đến Hà Nội" }] },
  ],
  steps: [
    { label: "Đã gửi yêu cầu" },
    { label: "Công ty đã xác nhận chỗ" },
    { label: "Đã chuyển khoản giữ chỗ", hint: "Vé QR gửi qua tin nhắn 2 ngày trước ngày đi" },
    { label: "Đã nhận vé QR" },
  ],
  chips: ["Bất kỳ", "Trong ngày", "2–3 ngày", "Từ 4 ngày"],
  callout: { title: "Bạn là công ty lữ hành?", text: "Đăng tour lên cổng này ngay từ tài khoản doanh nghiệp Ovenote." },
  warning: { title: "Chuyển khoản giữ chỗ", text: "Theo hướng dẫn công ty gửi qua tin nhắn, nội dung ghi mã đặt chỗ." },
  empty: { title: "Chưa có tour khớp bộ lọc", text: "Thử bỏ bớt điều kiện." },
  ticketCode: "OVN-261205-0417",
  adults: { label: "Người lớn", hint: "Từ 12 tuổi" },
  children: { label: "Trẻ em", hint: "5–11 tuổi" },
} as const;
