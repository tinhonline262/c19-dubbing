import { formatPrice, PLANS } from "./plans.ts";

const SUBSCRIPTION_PRICES = PLANS.filter((plan) => plan.monthlyPriceUsd > 0)
  .map((plan) => `${formatPrice(plan.monthlyPriceUsd)} mỗi tháng cho gói ${plan.name}`)
  .join(" và ");

export interface FaqItem {
  id: string;
  title: string;
  content: string;
}

export const FAQ_GROUPS: readonly { title: string; items: readonly FaqItem[] }[] = [
  {
    title: "Sản phẩm",
    items: [
      {
        id: "available",
        title: "Bây giờ dùng được chưa?",
        content:
          "Chưa. Hệ thống đang được viết theo từng giai đoạn, tiến độ ở trang Lộ trình. Trang này cho xem trước cách sản phẩm hoạt động bằng bản giả lập.",
      },
      {
        id: "input",
        title: "Tải lên được video như thế nào?",
        content:
          "Một người nói tiếng Việt, tệp tối đa 500 MB và dài tối đa 35 phút. Bạn cần là người quay, hoặc có quyền dùng video đó.",
      },
      {
        id: "output",
        title: "Tôi nhận lại những gì?",
        content: "Video có giọng tiếng Anh tổng hợp, phụ đề tiếng Việt và phụ đề tiếng Anh.",
      },
      {
        id: "voice-clone",
        title: "Có giữ giọng của tôi không?",
        content:
          "Không. Tiếng Anh do giọng tổng hợp có sẵn đọc. Hệ thống cũng không khớp khẩu hình và không tách nhiều người nói.",
      },
      {
        id: "youtube",
        title: "Khác gì lồng tiếng tự động của YouTube?",
        content:
          "Video nội bộ không phải đưa lên YouTube, việc xử lý chạy trên máy của bạn hoặc của trường, và độ lệch giữa lời với hình được đo cho từng câu.",
      },
    ],
  },
  {
    title: "Xử lý",
    items: [
      {
        id: "duration",
        title: "Mất bao lâu để xong một video?",
        content:
          "Theo ước tính từ số đo, video 5 phút với giọng Kokoro mất khoảng 5,5 phút trên một máy và 2,4 phút trên ba máy; với giọng Piper là khoảng 1 phút và nửa phút. Chưa tính thời gian tải tệp.",
      },
      {
        id: "more-workers",
        title: "Thêm máy có luôn nhanh hơn không?",
        content:
          "Không hẳn. Tách, dịch và ghép chạy trên một máy. Với giọng nhẹ như Piper, ba máy chỉ nhanh hơn một máy khoảng 1,9 lần.",
      },
      {
        id: "worker-lost",
        title: "Một máy tắt giữa chừng thì sao?",
        content:
          "Đoạn đang làm hết hạn mượn sau tối đa 30 giây rồi được giao cho máy khác. Các đoạn đã xong không phải làm lại.",
      },
    ],
  },
  {
    title: "Dữ liệu và giá",
    items: [
      {
        id: "third-party",
        title: "Nội dung bài giảng có bị gửi ra ngoài không?",
        content:
          "Chép lời và đọc chạy trên máy xử lý của hệ thống. Riêng bước dịch gửi phần chữ đã chép tới dịch vụ LLM; video và âm thanh thì không.",
      },
      {
        id: "price",
        title: "Gói thuê bao giá bao nhiêu, khi nào mua được?",
        content: `Giá là ${SUBSCRIPTION_PRICES}, tính bằng USD. Hiện chưa mua được: mô hình chép lời đang dự kiến chỉ cho dùng phi thương mại, nên gói thu phí chỉ mở sau khi thay bằng mô hình có giấy phép phù hợp.`,
      },
      {
        id: "self-host",
        title: "Tự chạy trên máy của mình được không?",
        content:
          "Được, đó là cách dùng chính trong thiết kế. Mã nguồn theo giấy phép MIT; mô hình AI có giấy phép riêng và bạn tự tải về.",
      },
    ],
  },
];
