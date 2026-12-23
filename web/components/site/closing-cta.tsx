import { ArrowUpRight } from "lucide-react";
import { DotGlobe } from "@/components/effects/dot-globe";
import { PointerMotion } from "@/components/effects/pointer-motion";
import { TextReveal } from "@/components/effects/text-reveal";
import { Eyebrow } from "@/components/site/section";
import { ButtonLink } from "@/components/ui/button";
import { REPO_URL } from "@/lib/site";

export function ClosingCta() {
  return (
    <section className="relative overflow-hidden border-b bg-linear-to-b from-transparent via-accent-deep via-35% to-accent-deep">
      <DotGlobe className="absolute inset-x-0 bottom-0 h-[34rem] w-full md:h-[44rem]" />
      {/* Chỉ các nút nhận chuột, phần còn lại để kéo được quả cầu nằm dưới */}
      <div className="frame pointer-events-none relative">
        <div className="frame-pad flex min-h-[54rem] flex-col items-center gap-4 pt-28 text-center md:min-h-[60rem] md:pt-36">
          <Eyebrow text="Bản demo" />
          <h2 className="max-w-[20ch] text-display">
            <TextReveal text="Xem thử một bài giảng đã lồng tiếng" highlight="đã lồng tiếng" />
          </h2>
          <p className="max-w-[48ch] text-lead text-white/80">
            Bản demo cho thấy trình xem chạy ra sao, kể cả khi bài chưa xử lý xong hoặc máy chủ mất kết nối.
          </p>
          <div className="pointer-events-auto mt-2 flex flex-wrap justify-center gap-3">
            <PointerMotion effect="magnetic">
              <ButtonLink href="/demo" size="lg">Xem demo</ButtonLink>
            </PointerMotion>
            <ButtonLink href={REPO_URL} variant="secondary" size="lg">
              Mã nguồn <ArrowUpRight aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
