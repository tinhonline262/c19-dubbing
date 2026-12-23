import type { Metadata } from "next";
import { PageHero, Section, SectionHeading } from "@/components/site/section";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { FAQ_GROUPS } from "@/lib/faq";
import { REPO_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hỏi đáp",
  description: "Trả lời về đầu vào, thời gian xử lý, dữ liệu và giá của C19.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="Hỏi đáp" title="Trả lời trước khi bạn hỏi" highlight="trước">
        <p>Chưa thấy câu của bạn thì mở một issue, nhóm trả lời công khai để người sau cùng đọc được.</p>
      </PageHero>
      {FAQ_GROUPS.map((group) => (
        <Section key={group.title} className="grid grid-cols-1 lg:grid-cols-[0.7fr_1fr]">
          <SectionHeading eyebrow={`${group.items.length} câu`} title={group.title} className="content-start pb-4 lg:border-r lg:pb-24" />
          <div data-reveal className="frame-pad pb-16 lg:py-24">
            <Accordion items={group.items} />
          </div>
        </Section>
      ))}
      <Section tone="rise">
        <SectionHeading eyebrow="GitHub" title="Hỏi thêm">
          <ButtonLink href={`${REPO_URL}/issues`} variant="secondary">
            Mở issue trên GitHub
          </ButtonLink>
        </SectionHeading>
      </Section>
    </>
  );
}
