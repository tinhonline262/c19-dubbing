import type { Metadata } from "next";
import { DemoPlayer } from "@/components/demo-player";
import { PageHero, Section, SectionHeading } from "@/components/site/section";

export const metadata: Metadata = {
  title: "Bản demo",
  description: "Trình xem bài giảng giả lập: đổi giữa tiếng gốc và tiếng Anh, và xem điều gì xảy ra khi bài chưa xử lý xong.",
};

const BEHAVIORS = [
  {
    title: "Đã xong",
    description: "Nghe tiếng Anh từ đầu tới cuối, tiếng gốc giảm còn 10%. Đổi về tiếng gốc lúc nào cũng được.",
  },
  {
    title: "Đang xử lý",
    description: "Nghe được phần đã xong. Tới chỗ chưa xong thì chờ tối đa 5 giây, rồi phát tiếp bằng tiếng gốc.",
  },
  { title: "Chưa lồng tiếng", description: "Phát tiếng gốc, kèm nút gửi bài đi xử lý." },
  { title: "Mất máy chủ", description: "Video gốc vẫn xem bình thường trong lúc trình xem tự nối lại." },
] as const;

export default function DemoPage() {
  return (
    <>
      <PageHero eyebrow="Bản demo" title="Xem một bài giảng đã lồng tiếng" highlight="đã lồng tiếng">
        <p>
          Bấm phát, tua, rồi đổi trạng thái bài giảng để xem trình xem xử lý ra sao. Thời điểm và tốc độ của từng câu
          tính bằng đúng công thức trong thiết kế.
        </p>
      </PageHero>
      <Section className="frame-pad py-12">
        <DemoPlayer />
      </Section>
      <Section tone="rise">
        <SectionHeading eyebrow="Trạng thái" title="Bốn trạng thái, luôn có gì đó để xem" highlight="luôn có" />
        <dl className="grid border-t sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
          {BEHAVIORS.map((item) => (
            <div key={item.title} data-reveal className="grid content-start gap-2 border-b p-6 last:border-b-0 md:p-8 lg:border-b-0">
              <dt className="text-heading">{item.title}</dt>
              <dd className="text-muted">{item.description}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
