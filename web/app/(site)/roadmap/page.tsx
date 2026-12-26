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

// Theo docs/phases.md; đổi ở đó thì sửa ở đây. Mốc của đồ án cố ý không đưa lên trang này.
const PHASES = [
  { id: "1", title: "End-to-End Dubbing MVP", dates: "Dự kiến 22/1/2027", isCurrent: true, result: "Đăng nhập, tải video trên web, nhận bản tiếng Anh", gate: "9 trên 10 video 5 phút tự xong; chặn được bốn ca tấn công qua lời nói" },
  { id: "2", title: "Nhiều máy, khớp hình", dates: "Dự kiến 30/1/2027", isCurrent: false, result: "Nhanh hơn nhờ nhiều máy, lời khớp hình hơn, đứt mạng không phải gửi lại từ đầu, mã hóa đường truyền giữa các máy", gate: "95% số câu lệch không quá 800 ms; tắt một máy thì việc được giao lại trong 40 giây" },
  { id: "1B", title: "Quản trị, credit, mua thử", dates: "Dự kiến 27/2/2027", isCurrent: false, result: "Xem và dùng credit, mua thử bằng tiền giả", gate: "Sổ credit khớp với mọi video, lần chỉnh và đơn mua thử" },
  { id: "3", title: "Sửa lời và chia sẻ", dates: "Dự kiến 13/3/2027", isCurrent: false, result: "Sửa từng câu, xem khi đang xử lý, gửi link cho người khác", gate: "Sửa một câu có bản mới trong 1 phút; thu hồi link thì mất quyền xem ngay" },
  { id: "4", title: "CLI và khóa API", dates: "Dự kiến 27/3/2027", isCurrent: false, result: "Tải lên và lấy kết quả bằng dòng lệnh", gate: "Thu hồi khóa có hiệu lực trong 1 phút" },
  { id: "5", title: "Go-live", dates: "Dự kiến 14/4/2027", isCurrent: false, result: "Ai cũng đăng ký được, mua gói thật", gate: "Video 5 phút xong trong 30 giây, đo trên server thật; hỏng một máy không mất dữ liệu; gói mua, đổi, hủy được và có hóa đơn" },
  { id: "6", title: "Mở rộng", dates: "Dự kiến 6/5/2027", isCurrent: false, result: "Tiện ích Chrome, thêm ngôn ngữ, mất một máy chủ vẫn chạy", gate: "Tắt một máy điều phối mà không mất video nào" },
] as const;

export default function RoadmapPage() {
  return (
    <>
      <PageHero eyebrow="Lộ trình" title="Mỗi giai đoạn có một điều kiện đo được" highlight="đo được">
        <p>Chưa đạt thì cắt bớt phạm vi, không bỏ qua điều kiện. Ngày là dự kiến, tính lại khi có thay đổi.</p>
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
