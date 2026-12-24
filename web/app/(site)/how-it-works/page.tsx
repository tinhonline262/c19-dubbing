import type { Metadata } from "next";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { HorizontalScroll } from "@/components/effects/horizontal-scroll";
import { JobConsole } from "@/components/job-console";
import { ClosingCta } from "@/components/site/closing-cta";
import { PageHero, Section, SectionHeading } from "@/components/site/section";
import { Badge } from "@/components/ui/badge";
import { UploadTerminal } from "@/components/upload-terminal";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Cách hoạt động",
  description: "Sáu khâu từ video tiếng Việt tới video tiếng Anh, giao thức tải tệp LDTP/1 và cách chia việc.",
};

const STAGES = [
  { title: "Tách và chia đoạn", isParallel: false, description: "Tách tiếng ra khỏi video, cắt thành đoạn khoảng 30 giây tại chỗ im lặng." },
  { title: "Chép lời", isParallel: true, description: "Tìm từng câu nói cùng mốc đầu, mốc cuối, rồi chép ra tiếng Việt." },
  { title: "Dịch", isParallel: false, description: "Gửi cả bài cho LLM trong một lượt để thuật ngữ nhất quán. Đoạn nào có bản dịch trước thì được đọc trước." },
  { title: "Đọc tiếng Anh", isParallel: true, description: "Tạo giọng cho từng câu, tăng tốc tối đa 1,25 lần nếu dài hơn chỗ trống." },
  { title: "Rút gọn", isParallel: false, description: "Câu nào vẫn quá dài thì xin bản dịch ngắn hơn đúng một lần, rồi đọc lại." },
  { title: "Ghép", isParallel: false, description: "Đặt từng câu vào đúng mốc trên dải tiếng, rồi thay vào video. Hình được giữ nguyên, không nén lại." },
] as const;

const FRAME_FIELDS = [
  { name: "magic", bytes: 2, span: "col-span-2", meaning: "Nhận ra đúng giao thức" },
  { name: "version", bytes: 1, span: "col-span-1", meaning: "Phiên bản, hiện là 1" },
  { name: "type", bytes: 1, span: "col-span-1", meaning: "Loại thông điệp" },
  { name: "requestId", bytes: 4, span: "col-span-4", meaning: "Ghép phản hồi với yêu cầu" },
  { name: "length", bytes: 4, span: "col-span-4", meaning: "Độ dài nội dung, tối đa 1 MiB" },
  { name: "crc32", bytes: 4, span: "col-span-4", meaning: "Phát hiện nội dung bị hỏng" },
] as const;

export default function HowItWorksPage() {
  return (
    <>
      <PageHero eyebrow="Cách hoạt động" title="Từ video tiếng Việt tới giọng tiếng Anh" highlight="giọng tiếng Anh">
        <p>Một máy điều phối giữ toàn bộ trạng thái. Các máy xử lý chỉ xin việc, làm, rồi trả kết quả.</p>
      </PageHero>

      <Section tone="glowRight" className="frame-pad py-16 md:py-24">
        <ArchitectureDiagram />
      </Section>

      <Section>
        <HorizontalScroll
          heading={
            <SectionHeading eyebrow="Chuỗi xử lý" title="Sáu khâu, hai khâu chia được cho nhiều máy" highlight="chia được">
              <p>Chép lời và đọc tiếng Anh nặng nhất, và cũng là hai khâu tách ra làm song song được.</p>
            </SectionHeading>
          }
        >
          {STAGES.map((stage, index) => (
            <li
              key={stage.title}
              className={cn(
                "flex w-[min(24rem,80vw)] flex-col gap-4 p-6 md:p-8 lg:min-h-80",
                stage.isParallel && "bg-accent-soft",
              )}
            >
              <span className="w-fit font-display text-figure text-outline">{index + 1}</span>
              <Badge tone={stage.isParallel ? "accent" : "neutral"} className="mt-auto">
                {stage.isParallel ? "Nhiều máy cùng lúc" : "Một máy"}
              </Badge>
              <h3 className="text-heading">{stage.title}</h3>
              <p className="text-muted">{stage.description}</p>
            </li>
          ))}
        </HorizontalScroll>
      </Section>

      <Section tone="glowLeft">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <SectionHeading eyebrow="LDTP/1" title="Giao thức riêng để chở tệp lớn" highlight="tệp lớn" className="lg:border-r">
            <p>
              LDTP/1 chạy trên TCP. Mỗi khung mở đầu bằng 16 byte cố định, trong đó có độ dài nội dung, nên bên nhận
              biết chắc một thông điệp kết thúc ở đâu.
            </p>
            <p className="mt-4">
              Bên gửi có tối đa 2 MiB chưa được xác nhận. Đó cũng là lượng gửi lại nhiều nhất khi đứt mạng.
            </p>
          </SectionHeading>
          <div data-reveal className="frame-pad grid grid-cols-1 items-center border-t py-12 lg:border-t-0">
            <UploadTerminal />
          </div>
        </div>
        <div data-reveal className="frame-pad border-t py-12">
          <h3 className="text-heading">16 byte đầu của mỗi khung</h3>
          <div className="mt-6 overflow-x-auto">
            <dl className="grid min-w-3xl grid-cols-16 divide-x rounded-lg border bg-surface">
              {FRAME_FIELDS.map((field) => (
                <div key={field.name} className={cn("grid content-start gap-1 py-4", field.bytes === 1 ? "px-1.5" : "px-3", field.span)}>
                  <dt className="font-mono text-xs lg:text-[0.8125rem]">{field.name}</dt>
                  <dd className="font-mono text-xs text-accent-fg">{field.bytes} byte</dd>
                  <dd className={cn("mt-2 text-sm text-muted", field.bytes === 1 && "sr-only")}>{field.meaning}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Hàng đợi" title="Máy rảnh tự lấy việc" highlight="tự lấy việc" className="pb-0 md:pb-0">
          <p>
            Mỗi đoạn được cho mượn 30 giây và phải gia hạn mỗi 10 giây. Máy chết thì không gia hạn được, đoạn tự quay
            lại hàng đợi.
          </p>
        </SectionHeading>
        <div data-reveal className="frame-pad py-12">
          <JobConsole />
        </div>
      </Section>

      <ClosingCta />
    </>
  );
}
