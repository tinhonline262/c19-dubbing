import { DotButton } from "@/components/ui/dot-button";

export default function NotFound() {
  return (
    <main className="frame frame-pad grid min-h-dvh content-center justify-items-start gap-5">
      <h1 className="text-display">Không có trang này</h1>
      <p className="max-w-[48ch] text-lead text-muted">Đường dẫn sai hoặc trang đã được chuyển đi.</p>
      <DotButton href="/">Về trang chủ</DotButton>
    </main>
  );
}
