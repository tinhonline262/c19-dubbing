import type { Metadata } from "next";
import { PlanCards } from "@/components/plan-cards";
import { ClosingCta } from "@/components/site/closing-cta";
import { PageHero, Section, SectionHeading } from "@/components/site/section";
import { Accordion } from "@/components/ui/accordion";
import { Table, Td, Th } from "@/components/ui/table";
import { UsageDots } from "@/components/usage-dots";
import { FAQ_GROUPS } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Bảng giá",
  description: "Tự chạy miễn phí với mã nguồn mở, hoặc thuê bao khi bản dịch vụ mở bán.",
};

const COMPARISON = [
  ["Máy xử lý", "Của bạn", "Của C19", "Của trường"],
  ["Nơi lưu tệp", "Máy của bạn", "Máy chủ C19", "Mạng của trường"],
  ["Khóa LLM để dịch", "Bạn tự cấp", "Đã gồm", "Trường tự cấp"],
  ["Tệp tối đa", "Đổi được", "500 MB, 35 phút", "Đổi được"],
  ["Video xử lý cùng lúc", "Đổi được", "2", "Theo hạn mức"],
  ["Thời gian lưu", "Đổi được", "7 ngày", "Đổi được"],
] as const;

const PRICING_FAQ = FAQ_GROUPS.find((group) => group.title === "Dữ liệu và giá")?.items ?? [];

export default function PricingPage() {
  return (
    <>
      <PageHero eyebrow="Bảng giá" title="Chọn nơi chạy, không chọn tính năng" highlight="nơi chạy,">
        <p>
          Ba gói dùng cùng một phần mềm và cho cùng kết quả. Khác nhau ở chỗ máy của ai xử lý và ai vận hành.
        </p>
      </PageHero>
      <Section>
        <PlanCards />
        <p className="frame-pad border-t py-5 text-sm text-faint">
          Hai gói thuê bao chưa mở bán. Giá và nội dung gói có thể đổi trước ngày mở bán.
        </p>
      </Section>
      <Section tone="glowRight">
        <SectionHeading eyebrow="Theo phút" title="Bạn cần bao nhiêu phút mỗi tháng?" highlight="bao nhiêu phút" className="pb-0 md:pb-0">
          <p>
            Khi mở bán, lượng dùng dự kiến tính theo phút video. Số phút của từng gói chưa chốt; kéo thử để biết bạn cần
            khoảng bao nhiêu.
          </p>
        </SectionHeading>
        <div data-reveal className="frame-pad py-12 md:pb-20">
          <UsageDots />
          <p className="mt-8 text-sm text-white/70">
            Mỗi chấm là một video 5 phút. Thời gian máy chạy tính cho giọng Piper trên ba máy, chưa kể thời gian tải tệp.
          </p>
        </div>
      </Section>
      <Section tone="glowLeft">
        <SectionHeading eyebrow="Ba gói" title="So sánh chi tiết" />
        <div data-reveal className="border-t">
          <Table aria-label="So sánh ba gói" className="text-base">
            <thead>
              <tr>
                <Th className="md:pl-10">Hạng mục</Th>
                <Th>Tự chạy</Th>
                <Th className="bg-surface text-ink">Cá nhân</Th>
                <Th>Trường học</Th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map(([name, selfHosted, personal, campus]) => (
                <tr key={name} className="last:[&_td]:border-b-0 last:[&_th]:border-b-0">
                  <Th scope="row" className="text-ink md:pl-10">
                    {name}
                  </Th>
                  <Td className="text-muted">{selfHosted}</Td>
                  <Td className="bg-surface">{personal}</Td>
                  <Td className="text-muted">{campus}</Td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </Section>
      <Section className="grid grid-cols-1 lg:grid-cols-[0.7fr_1fr]">
        <SectionHeading eyebrow="Hỏi đáp" title="Trước khi bạn chọn" className="content-start lg:border-r" />
        <div data-reveal className="frame-pad pb-16 lg:py-24">
          <Accordion items={PRICING_FAQ} />
        </div>
      </Section>
      <ClosingCta />
    </>
  );
}
