import type { Metadata } from "next";
import { ClosingCta } from "@/components/site/closing-cta";
import { PageHero, Section, SectionHeading } from "@/components/site/section";
import { SpeedChart } from "@/components/speed-chart";
import { Table, Td, Th } from "@/components/ui/table";

export const metadata: Metadata = {
  title: "Tính năng",
  description: "Tải lên, lồng tiếng, khớp thời gian, chịu lỗi và xem kết quả: năm chức năng chính và mức phải đạt.",
};

const FUNCTIONS = [
  {
    title: "Tải lên, đứt mạng thì tiếp tục",
    description: "Tệp đi qua giao thức TCP riêng. Máy chủ chỉ xác nhận phần đã ghi xuống đĩa.",
    goal: "Ngắt ở 50% rồi nối lại: gửi lại không quá 2 MiB, SHA-256 hai đầu trùng nhau",
  },
  {
    title: "Lồng tiếng tự động",
    description: "Từ video gốc tới video tiếng Anh, không phải làm tay bước nào.",
    goal: "Video 5 phút xong trong tối đa 5 phút với ba máy xử lý",
  },
  {
    title: "Khớp thời gian lời với hình",
    description: "Mốc của mỗi câu lấy từ bộ phát hiện tiếng nói, nên đổi mô hình chép lời không làm lệch.",
    goal: "95% số câu bắt đầu lệch không quá 800 ms",
  },
  {
    title: "Chịu lỗi khi mất một máy",
    description: "Việc được cho mượn có thời hạn. Kết quả trả muộn bị từ chối, không ghi đè lên bản mới.",
    goal: "Đoạn dở được giao lại trong 40 giây, không mất đoạn nào",
  },
  {
    title: "Xem tiến độ và tải kết quả",
    description: "Tiến độ đẩy thẳng tới trình duyệt. Tải được video, phụ đề Việt và phụ đề Anh.",
    goal: "Tiến độ cập nhật trong 1 giây",
  },
] as const;

const VOICES = [
  { name: "Piper", rtf: "0,09–0,11", score: "Chưa có", use: "Bản nhanh, xem thử" },
  { name: "Supertonic 3", rtf: "0,26", score: "4,32", use: "Cân bằng giữa tốc độ và độ tự nhiên" },
  { name: "Kokoro 82M", rtf: "0,92", score: "4,44", use: "Bản hoàn chỉnh" },
] as const;

const EXCLUSIONS = [
  "Không khớp khẩu hình",
  "Không nhân bản giọng người thật",
  "Không tách nhiều người nói",
  "Không lồng tiếng cho phát trực tiếp",
] as const;

export default function PlatformPage() {
  return (
    <>
      <PageHero eyebrow="Tính năng" title="Năm việc, mỗi việc một mức phải đạt" highlight="phải đạt">
        <p>
          Mỗi chức năng đi kèm một con số để kiểm. Đây là mục tiêu thiết kế; số đo thật sẽ thay vào khi từng giai đoạn
          hoàn thành.
        </p>
      </PageHero>

      <Section>
        <ul>
          {FUNCTIONS.map((item) => (
            <li
              key={item.title}
              data-reveal
              className="frame-pad grid gap-x-12 gap-y-4 border-b py-10 last:border-b-0 md:grid-cols-[1.2fr_1fr] md:py-14"
            >
              <div className="grid content-start gap-3">
                <h2 className="text-title">{item.title}</h2>
                <p className="max-w-[52ch] text-muted">{item.description}</p>
              </div>
              <div className="grid content-start gap-1 border-l-2 border-accent pl-5">
                <p className="eyebrow text-faint">Mục tiêu</p>
                <p className="text-lead">{item.goal}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="glowRight">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_30rem]">
          <SectionHeading eyebrow="Giọng đọc" title="Chọn giọng theo thời gian bạn có" highlight="thời gian" className="content-start lg:border-r">
            <p>Giọng tự nhiên hơn thì đọc lâu hơn. Đổi giọng và độ dài ở biểu đồ để so.</p>
          </SectionHeading>
          <div data-reveal className="frame-pad border-t py-12 lg:border-t-0">
            <SpeedChart />
          </div>
        </div>
        <div data-reveal className="border-t">
          <Table aria-label="So sánh giọng đọc">
            <thead>
              <tr>
                <Th className="md:pl-10">Giọng</Th>
                <Th>Thời gian đọc mỗi giây âm thanh</Th>
                <Th>Điểm tự nhiên (thang 5)</Th>
                <Th>Dùng cho</Th>
              </tr>
            </thead>
            <tbody>
              {VOICES.map((voice) => (
                <tr key={voice.name} className="last:[&_td]:border-b-0">
                  <Td className="font-medium md:pl-10">{voice.name}</Td>
                  <Td className="font-mono">{voice.rtf} giây</Td>
                  <Td className="font-mono">{voice.score}</Td>
                  <Td className="text-muted">{voice.use}</Td>
                </tr>
              ))}
            </tbody>
          </Table>
          <p className="frame-pad border-t py-4 text-sm text-faint">
            Tốc độ đo trên một luồng CPU. Điểm tự nhiên do máy chấm, lấy từ một bài đo của bên thứ ba.
          </p>
        </div>
      </Section>

      <Section className="grid lg:grid-cols-2">
        <SectionHeading eyebrow="Ngoài phạm vi" title="Những việc C19 không làm" highlight="không làm" className="lg:border-r">
          <p>Đầu vào là bài giảng một người nói, đã quay xong.</p>
        </SectionHeading>
        <ul className="grid content-center border-t lg:border-t-0">
          {EXCLUSIONS.map((item) => (
            <li key={item} data-reveal className="frame-pad border-b py-4 text-lead text-muted last:border-b-0">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <ClosingCta />
    </>
  );
}
