import type { Metadata } from "next";
import { PageHero } from "@/components/site/section";
import { ComponentGallery } from "./component-gallery";
import { Foundations } from "./foundations";

export const metadata: Metadata = {
  title: "Hệ thiết kế",
  description: "Token, thành phần và quy tắc giao diện của C19.",
  robots: { index: false },
};

export default function DesignSystemPage() {
  return (
    <>
      <PageHero eyebrow="Token và thành phần" title="Hệ thiết kế của C19" highlight="Hệ thiết kế">
        <p>
          Một thang xanh, viền mảnh, chữ rõ dấu. Mọi trang của C19 dựng từ các token và thành phần dưới đây; quy tắc dùng
          nằm trong docs/design-system.md.
        </p>
      </PageHero>
      <Foundations />
      <ComponentGallery />
    </>
  );
}
