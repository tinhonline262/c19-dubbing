import { Section, SectionHeading } from "@/components/site/section";
import { cn } from "@/lib/cn";

const COLORS = [
  { name: "canvas", className: "bg-canvas", use: "Nền trang" },
  { name: "surface", className: "bg-surface", use: "Thẻ, hộp thoại" },
  { name: "raised", className: "bg-raised", use: "Nút phụ, mục đang chọn" },
  { name: "ink", className: "bg-ink", use: "Chữ chính" },
  { name: "muted", className: "bg-muted", use: "Chữ phụ" },
  { name: "faint", className: "bg-faint", use: "Nhãn, chú thích" },
  { name: "source", className: "bg-source", use: "Tiếng gốc, phần chưa làm" },
  { name: "accent", className: "bg-accent", use: "Tiếng Anh, hành động chính" },
  { name: "accent-ink", className: "bg-accent-ink", use: "Chữ và biểu tượng màu nhấn" },
  { name: "danger", className: "bg-danger", use: "Chỉ khi có lỗi" },
] as const;

const TYPE_SCALE = [
  { name: "text-display", className: "text-display", sample: "Nghe bằng tiếng Anh" },
  { name: "text-title", className: "text-title", sample: "Lời khớp với hình" },
  { name: "text-heading", className: "text-heading", sample: "Đứt mạng thì gửi tiếp từ chỗ dừng" },
  { name: "text-base", className: "text-base", sample: "Mỗi câu tiếng Anh có chỗ trống đúng bằng câu gốc." },
  { name: "text-sm", className: "text-sm", sample: "Ước tính từ số đo, chưa tính thời gian tải tệp." },
  { name: "font-mono text-sm", className: "font-mono text-sm", sample: "UPLOAD_READY 47 MiB" },
] as const;

const SURFACES = [
  { name: "góc vuông", className: "", use: "Nút, ô nhập, nhãn" },
  { name: "rounded-lg", className: "rounded-lg", use: "Thẻ, hộp thoại" },
  { name: "bg-scanlines shadow-glow", className: "border-accent bg-accent bg-scanlines shadow-glow", use: "Chỉ cho nút chính" },
] as const;

export function Foundations() {
  return (
    <>
      <Section>
        <SectionHeading title="Màu">
          <p>Xám là tiếng gốc, màu nhấn là tiếng Anh. Quy ước này giữ nguyên ở biểu đồ, trục thời gian và tiến độ.</p>
        </SectionHeading>
        <ul className="grid gap-px border-t bg-line sm:grid-cols-2 lg:grid-cols-5">
          {COLORS.map((color) => (
            <li key={color.name} className="grid gap-4 bg-canvas p-5">
              <span aria-hidden="true" className={cn("h-16 border", color.className)} />
              <span className="grid gap-1">
                <span className="font-mono text-sm">{color.name}</span>
                <span className="text-sm text-muted">{color.use}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <SectionHeading title="Chữ">
          <p>Be Vietnam Pro cho giao diện, JetBrains Mono cho mã, mốc thời gian và số kỹ thuật.</p>
        </SectionHeading>
        <ul className="border-t">
          {TYPE_SCALE.map((type) => (
            <li key={type.name} className="frame-pad grid items-baseline gap-x-8 gap-y-2 border-b py-6 last:border-b-0 md:grid-cols-[12rem_1fr]">
              <span className="font-mono text-sm text-faint">{type.name}</span>
              <span className={type.className}>{type.sample}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <SectionHeading title="Viền và góc">
          <p>Phân lớp bằng viền 1 px và màu nền. Quầng sáng chỉ dành cho nút chính.</p>
        </SectionHeading>
        <ul className="frame-pad grid gap-6 border-t py-10 sm:grid-cols-3">
          {SURFACES.map((surface) => (
            <li key={surface.name} className="grid gap-3">
              <span aria-hidden="true" className={cn("h-24 border border-line-strong bg-surface", surface.className)} />
              <span className="font-mono text-sm">{surface.name}</span>
              <span className="text-sm text-muted">{surface.use}</span>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
