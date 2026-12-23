import type { Metadata } from "next";
import { Suspense } from "react";
import { VideoDetail } from "@/components/dashboard/video-detail";
import { Skeleton } from "@/components/ui/feedback";

export const metadata: Metadata = { title: "Chi tiết video" };

// Trang xuất tĩnh nên mã job nằm ở tham số ?id=, chỉ đọc được trong trình duyệt.
export default function VideoPage() {
  return (
    <Suspense
      fallback={
        <div className="grid gap-6">
          <Skeleton className="h-9 w-2/3" />
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      }
    >
      <VideoDetail />
    </Suspense>
  );
}
