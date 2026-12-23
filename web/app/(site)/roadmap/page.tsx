import type { Metadata } from "next";
import { PageHero, Section, SectionHeading } from "@/components/site/section";
import { Badge, StatusDot } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { REPO_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lộ trình",
  description: "Các giai đoạn của C19, thời gian dự kiến và điều kiện để sang giai đoạn sau.",
};

// Theo docs/phases.md; đổi ở đó thì sửa ở đây.
const PHASES = [
  { id: "P0", title: "Nền tảng", dates: "23–27/12/2026", isCurrent: true, result: "Kho mã, môi trường thử, bản thử mô hình AI", gate: "Có số đo độ chính xác và tốc độ thật" },
  { id: "P1", title: "Kênh tải tệp", dates: "28/12–6/1", isCurrent: false, result: "Tải lên, nối lại và tải xuống bằng dòng lệnh", gate: "50 người tải cùng lúc không lỗi giao thức" },
  { id: "P2", title: "Phân việc và chép lời", dates: "7–15/1", isCurrent: false, result: "Ba máy chép lời song song, có phụ đề Việt", gate: "Tắt một máy, việc được giao lại trong 40 giây" },
  { id: "P3", title: "Dịch, đọc, ghép", dates: "16–25/1", isCurrent: false, result: "Video 5 phút có tiếng Anh", gate: "95% số câu lệch không quá 800 ms" },
  { id: "P4", title: "Bảo mật và web", dates: "26–31/1", isCurrent: false, result: "TLS, đăng nhập, trang quản lý video", gate: "Chặn được cả bốn ca tấn công qua lời nói" },
  { id: "P5", title: "Đo kiểm", dates: "1–3/2", isCurrent: false, result: "Số liệu trên bốn máy", gate: "Mỗi cấu hình đo ba lần" },
  { id: "P6", title: "Hoàn thiện", dates: "11–18/2", isCurrent: false, result: "Báo cáo và gói cài đặt", gate: "Cài và chạy được trên máy khác" },
  { id: "P7", title: "Tiện ích Chrome", dates: "7–31/1, song song", isCurrent: false, result: "Nghe tiếng Anh ngay trên trang xem", gate: "95% thời gian lệch dưới 200 ms" },
  { id: "P8", title: "Vận hành", dates: "Sau P6", isCurrent: false, result: "Nhiều máy điều phối sau một cổng vào", gate: "Tắt một máy điều phối, job vẫn xong" },
] as const;

export default function RoadmapPage() {
  return (
    <>
      <PageHero eyebrow="Lộ trình" title="Xong giai đoạn này mới sang giai đoạn sau" highlight="mới sang">
        <p>Mỗi giai đoạn có một điều kiện đo được. Chưa đạt thì cắt bớt phạm vi, không bỏ qua điều kiện.</p>
      </PageHero>
      <Section>
        <ol>
          {PHASES.map((phase) => (
            <li
              key={phase.id}
              data-reveal
              aria-current={phase.isCurrent ? "step" : undefined}
              className={cn(
                "frame-pad grid gap-x-8 gap-y-3 border-b border-l-2 border-l-transparent py-8 last:border-b-0 md:grid-cols-[3rem_1.1fr_1fr_1fr] md:py-10",
                phase.isCurrent && "border-l-accent bg-surface",
              )}
            >
              <span className="font-mono text-accent-fg">{phase.id}</span>
              <div className="grid content-start gap-2">
                <h2 className="text-heading">{phase.title}</h2>
                <p className="text-sm text-faint">{phase.dates}</p>
                {phase.isCurrent && (
                  <Badge tone="accent">
                    <StatusDot active /> Đang làm
                  </Badge>
                )}
              </div>
              <div>
                <p className="eyebrow text-faint">Kết quả</p>
                <p>{phase.result}</p>
              </div>
              <div>
                <p className="eyebrow text-faint">Điều kiện qua cổng</p>
                <p className="text-muted">{phase.gate}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="rise">
        <SectionHeading eyebrow="Mã nguồn mở" title="Theo dõi từng thay đổi">
          <p className="mb-6">Mọi thay đổi đi qua pull request công khai, kèm kết quả kiểm tra tự động.</p>
          <ButtonLink href={`${REPO_URL}/pulls?q=is%3Apr`} variant="secondary">
            Xem pull request
          </ButtonLink>
        </SectionHeading>
      </Section>
    </>
  );
}
