import { fitUtterances, type Utterance } from "./timing.ts";

export const LECTURE_TITLE = "Vì sao TCP là giao thức tin cậy";
export const LECTURE_MS = 46_000;

const KOKORO_CHARS_PER_SECOND = 17.5;

const UTTERANCES: readonly Utterance[] = [
  {
    id: "u1",
    startMs: 600,
    endMs: 5200,
    source: "Hôm nay chúng ta tìm hiểu vì sao TCP là giao thức tin cậy.",
    target: "Today we look at why TCP is a reliable protocol.",
  },
  {
    id: "u2",
    startMs: 5900,
    endMs: 9300,
    source: "Mỗi đoạn dữ liệu mang một số thứ tự để bên nhận xếp lại cho đúng.",
    target: "Every segment carries a sequence number, so the receiver can put the data back in order.",
  },
  {
    id: "u3",
    startMs: 10_200,
    endMs: 14_600,
    source: "Bên nhận báo lại đã nhận tới đâu, gọi là ACK.",
    target: "The receiver replies with an acknowledgement, an ACK, that says how far it has read.",
  },
  {
    id: "u4",
    startMs: 15_300,
    endMs: 18_700,
    source: "Hết giờ mà không thấy ACK thì bên gửi gửi lại.",
    target: "If no acknowledgement arrives before the timer runs out, the sender transmits the same data again.",
  },
  {
    id: "u5",
    startMs: 19_300,
    endMs: 24_000,
    source: "Nhờ vậy, mất gói trên đường truyền không làm hỏng tệp.",
    target: "So a lost packet never corrupts the file.",
  },
  {
    id: "u6",
    startMs: 25_200,
    endMs: 30_200,
    source: "Nhưng gửi từng gói rồi chờ thì rất chậm.",
    target: "But sending one packet and then waiting is very slow.",
  },
  {
    id: "u7",
    startMs: 31_000,
    endMs: 37_200,
    source: "Vì thế TCP dùng cửa sổ: gửi nhiều gói rồi mới chờ xác nhận.",
    target: "That is why TCP uses a window: it sends several packets before it waits for a reply.",
  },
  {
    id: "u8",
    startMs: 38_000,
    endMs: 43_500,
    source: "Ở bài sau, ta sẽ tính kích thước cửa sổ phù hợp.",
    target: "In the next lesson we will work out the right window size.",
  },
];

export const LECTURE = fitUtterances(UTTERANCES, LECTURE_MS, KOKORO_CHARS_PER_SECOND);
