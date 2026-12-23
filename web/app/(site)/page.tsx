import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ConfigViewer } from "@/components/config-viewer";
import { DubTimeline } from "@/components/dub-timeline";
import { CountUp } from "@/components/effects/count-up";
import { DotMorph } from "@/components/effects/dot-morph";
import { DotTerrain } from "@/components/effects/dot-terrain";
import { Marquee } from "@/components/effects/marquee";
import { PointerMotion } from "@/components/effects/pointer-motion";
import { Spotlight } from "@/components/effects/spotlight";
import { TextReveal } from "@/components/effects/text-reveal";
import { HeroSample } from "@/components/hero-sample";
import { JobConsole } from "@/components/job-console";
import { PlanCards } from "@/components/plan-cards";
import { ClosingCta } from "@/components/site/closing-cta";
import { Section, SectionHeading } from "@/components/site/section";
import { SpeedChart } from "@/components/speed-chart";
import { Accordion } from "@/components/ui/accordion";
import { StatusDot } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { UploadTerminal } from "@/components/upload-terminal";
import { FAQ_GROUPS } from "@/lib/faq";

const TECHNOLOGIES = [
  "Zipformer",
  "sherpa-onnx",
  "Piper",
  "Kokoro",
  "FFmpeg",
  "LDTP/1 trên TCP",
  "gRPC",
  "HLS",
  "SSE",
  "Java 21",
  "Docker Compose",
] as const;

const STEPS = [
  { title: "Tải lên", description: "Gửi video gốc một lần. Đứt mạng thì gửi tiếp từ chỗ dừng." },
  { title: "Lồng tiếng", description: "Các máy cùng chép lời và đọc. Bước dịch thấy được cả bài nên thuật ngữ nhất quán." },
  { title: "Xem", description: "Nghe được ngay khi đoạn đầu xong, không phải chờ hết bài." },
] as const;

const FEATURES = [
  {
    title: "Không mất việc khi hỏng máy",
    description: "Máy xử lý không giữ trạng thái. Đoạn dở được giao cho máy khác, đoạn đã xong giữ nguyên.",
  },
  {
    title: "Lồng một lần, xem nhiều lần",
    description: "Kết quả lưu theo nội dung tệp, nên tải lại đúng video đó thì có kết quả ngay.",
  },
  {
    title: "Phụ đề đi kèm",
    description: "Mỗi video có phụ đề tiếng Việt và tiếng Anh, cùng mốc thời gian với lời.",
  },
  {
    title: "Thêm máy là thêm sức",
    description: "Máy mới tự gọi tới và xin việc. Không phải sửa cấu hình máy điều phối.",
  },
] as const;

const MEASUREMENTS = [
  { value: 0.03, decimals: 2, unit: "", label: "thời gian chép lời trên mỗi giây âm thanh, một luồng CPU" },
  { value: 0.1, decimals: 2, unit: "", label: "thời gian đọc bằng giọng Piper trên mỗi giây âm thanh" },
  { value: 7.97, decimals: 2, unit: "%", label: "từ chép sai trên bộ VLSP2025, do tác giả mô hình công bố" },
  { value: 1.25, decimals: 2, unit: "×", label: "mức tăng tốc giọng đọc cao nhất để khớp hình" },
] as const;

const HOME_FAQ = FAQ_GROUPS.flatMap((group) => group.items).filter((item) =>
  ["available", "output", "duration", "worker-lost", "third-party", "price"].includes(item.id),
);

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b bg-linear-to-b from-canvas from-35% to-accent-deep">
        <DotTerrain className="absolute inset-0 size-full" />
        <div className="absolute inset-0 bg-linear-to-t from-accent-deep via-accent-deep/55 via-30% to-transparent to-65%" />
        <div className="frame relative">
          <div className="frame-pad grid min-h-[calc(100svh-4rem)] grid-cols-1 content-end items-end gap-10 pt-40 pb-10 md:pb-16 lg:grid-cols-[1fr_25rem]">
            <div className="grid justify-items-start gap-5">
              <Link
                href="/roadmap"
                className="flex items-center gap-2.5 border border-line-strong bg-canvas/80 px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink"
              >
                <StatusDot active /> Đang phát triển, xem lộ trình <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
              <h1 className="text-display">
                <span className="block">Bài giảng tiếng Việt,</span>
                <span className="block">
                  nghe bằng <span className="text-glow">tiếng Anh</span>
                </span>
                <span lang="en" className="mt-3 block serif-accent text-white/85">
                  heard in English, in time with every picture
                </span>
              </h1>
              <p className="max-w-[54ch] text-lead text-white/80">
                Tải video lên một lần. C19 chép lời, dịch và đọc tiếng Anh khớp với từng câu trên hình.
              </p>
              <div className="flex flex-wrap gap-3">
                <PointerMotion effect="magnetic">
                  <ButtonLink href="/demo" size="lg">Xem demo</ButtonLink>
                </PointerMotion>
                <ButtonLink href="/how-it-works" variant="secondary" size="lg">
                  Cách hoạt động
                </ButtonLink>
              </div>
            </div>
            <div className="lg:mb-24">
              <HeroSample />
            </div>
          </div>
        </div>
      </section>

      <Section tone="flood">
        <Marquee label="Công nghệ trong thiết kế" items={TECHNOLOGIES} />
      </Section>

      <Section tone="fall" className="grid grid-cols-1 items-center lg:grid-cols-[1fr_34rem]">
        <p className="frame-pad pt-20 font-display text-display lg:py-32">
          <TextReveal
            mode="scrub"
            highlight="đúng lúc"
            text="Người giảng nói tiếng Việt. Người xem nghe tiếng Anh, đúng lúc hình đang nói tới. Ở giữa là nhiều máy tính bình thường chia nhau làm việc."
          />
        </p>
        <DotMorph className="h-96 w-full lg:h-[36rem]" />
      </Section>

      <Section tone="glowRight" className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr]">
        <div className="lg:border-r">
          <SectionHeading eyebrow="Phân việc" title="Một bài giảng dài, nhiều máy cùng làm" highlight="nhiều máy">
            <p>
              Video được cắt thành các đoạn khoảng 30 giây ở chỗ im lặng. Máy nào rảnh thì lấy đoạn kế tiếp, nên máy
              nhanh làm nhiều hơn máy chậm.
            </p>
          </SectionHeading>
          <ol className="grid border-t sm:grid-cols-3 sm:divide-x">
            {STEPS.map((step, index) => (
              <li key={step.title} data-reveal className="grid content-start gap-2 border-b p-5 last:border-b-0 sm:border-b-0 md:p-6">
                <span className="font-mono text-sm text-accent-fg">{index + 1}</span>
                <h3 className="text-heading">{step.title}</h3>
                <p className="text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
        <div data-reveal className="frame-pad grid grid-cols-1 items-center border-t py-12 lg:border-t-0">
          <PointerMotion effect="tilt">
            <UploadTerminal />
          </PointerMotion>
        </div>
      </Section>

      <Section tone="glowLeft">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_30rem]">
          <SectionHeading eyebrow="Tốc độ" title="Biết trước mất bao lâu, và vì sao" highlight="bao lâu," className="lg:border-r">
            <p>
              Chép lời và đọc chia được cho nhiều máy; tách, dịch và ghép thì không. Giọng càng nặng, thêm máy càng có
              lợi.
            </p>
            <p className="mt-4 text-sm text-white/70">
              Ước tính từ tốc độ đo ngày 19/12/2026 trên máy ảo 2 vCPU, chưa tính thời gian tải tệp.
            </p>
          </SectionHeading>
          <div data-reveal className="frame-pad border-t py-12 lg:border-t-0">
            <PointerMotion effect="tilt">
              <SpeedChart />
            </PointerMotion>
          </div>
        </div>
        <div className="grid grid-cols-1 border-t lg:grid-cols-[30rem_1fr]">
          <div data-reveal className="frame-pad grid grid-cols-1 items-center py-12 lg:border-r">
            <PointerMotion effect="tilt">
              <Card>
                <CardHeader>
                  <CardTitle>Trục thời gian của bài mẫu</CardTitle>
                </CardHeader>
                <CardContent className="py-6">
                  <DubTimeline />
                </CardContent>
              </Card>
            </PointerMotion>
          </div>
          <SectionHeading eyebrow="Khớp thời gian" title="Lời khớp với hình, từng câu một" highlight="khớp với hình" className="border-t lg:border-t-0">
            <p>
              Mỗi câu tiếng Anh có chỗ trống đúng bằng câu gốc. Câu dài được đọc nhanh hơn tối đa 1,25 lần, vẫn dài thì
              được viết ngắn lại. Độ lệch còn lại hết ở khoảng lặng kế tiếp.
            </p>
          </SectionHeading>
        </div>
        <ul className="grid border-t sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <li key={feature.title} data-reveal className="border-b sm:odd:border-r lg:border-r lg:border-b-0 lg:last:border-r-0">
              <Spotlight className="h-full p-6 md:p-8">
                <h3 className="text-heading">{feature.title}</h3>
                <p className="mt-3 text-muted">{feature.description}</p>
              </Spotlight>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="rise">
        <SectionHeading eyebrow="Chịu lỗi" title="Thử tắt một máy giữa chừng" highlight="tắt một máy" className="pb-0 md:pb-0">
          <p>Đoạn của máy đó hết hạn mượn, quay về hàng đợi, rồi máy khác nhận. Job vẫn xong.</p>
        </SectionHeading>
        <div data-reveal className="frame-pad py-12">
          <JobConsole />
        </div>
      </Section>

      <Section tone="fall">
        <SectionHeading eyebrow="Cấu hình" title="Giới hạn nằm trong cấu hình, bạn đổi được" highlight="bạn đổi được">
          <p>Không có con số nào giấu trong mã. Chọn một quy tắc để thấy dòng cấu hình đứng sau nó.</p>
        </SectionHeading>
        <div className="border-t">
          <ConfigViewer />
        </div>
      </Section>

      <Section>
        <dl className="grid sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
          {MEASUREMENTS.map((item) => (
            <div key={item.label} data-reveal className="flex flex-col-reverse justify-end gap-3 border-b p-6 last:border-b-0 md:p-8 lg:border-b-0">
              <dt className="text-muted">{item.label}</dt>
              <dd className="font-display text-figure tabular-nums">
                <span className="text-outline">
                  <CountUp value={item.value} decimals={item.decimals} />
                  {item.unit}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="glowRight">
        <SectionHeading eyebrow="Bảng giá" title="Tự chạy miễn phí, hoặc thuê bao theo tháng" highlight="miễn phí,">
          <p>
            Mã nguồn mở, thiết kế để chạy trên máy của bạn. Không muốn dựng máy thì chờ gói thuê bao, hiện chưa mở bán.
          </p>
        </SectionHeading>
        <div className="border-t">
          <PlanCards />
        </div>
      </Section>

      <Section className="grid grid-cols-1 lg:grid-cols-[0.7fr_1fr]">
        <SectionHeading eyebrow="Hỏi đáp" title="Câu hỏi thường gặp" className="content-start lg:border-r">
          <Link href="/faq" className="text-accent-fg underline underline-offset-4 hover:text-ink">
            Xem tất cả câu hỏi
          </Link>
        </SectionHeading>
        <div data-reveal className="frame-pad pb-16 lg:py-24">
          <Accordion items={HOME_FAQ} />
        </div>
      </Section>

      <ClosingCta />
    </>
  );
}
