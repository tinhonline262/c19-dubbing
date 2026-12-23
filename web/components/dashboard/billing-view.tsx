"use client";

import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/feedback";
import { formatPrice, PLANS } from "@/lib/plans";
import { isRunning, LIMITS } from "@/lib/workspace";
import { PageHeader } from "./shell";
import { useWorkspace } from "./workspace-provider";

const CURRENT_PLAN_ID = "personal";

export function BillingView() {
  const { jobs } = useWorkspace();
  const activeJobs = jobs.filter(isRunning).length;
  const largestMb = Math.max(0, ...jobs.map((job) => job.sizeMb));
  const longestMinutes = Math.ceil(Math.max(0, ...jobs.map((job) => job.durationSeconds)) / 60);

  const usage = [
    { label: "Video xử lý cùng lúc", used: activeJobs, limit: LIMITS.activeJobs, unit: "" },
    { label: "Tệp lớn nhất đã tải", used: largestMb, limit: LIMITS.fileMb, unit: " MB" },
    { label: "Video dài nhất đã tải", used: longestMinutes, limit: LIMITS.videoMinutes, unit: " phút" },
  ];

  return (
    <>
      <PageHeader
        title="Gói và hạn mức"
        description="Gói thuê bao chưa mở bán, nên chưa có hóa đơn và chưa đổi gói được."
      />

      <Card>
        <CardHeader>
          <CardTitle>Hạn mức của gói Cá nhân</CardTitle>
          <span className="text-sm text-muted">Lưu kết quả {LIMITS.retentionDays} ngày</span>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-3 md:p-6">
          {usage.map((item) => (
            <div key={item.label} className="grid gap-2.5">
              <p className="text-sm text-muted">{item.label}</p>
              <p className="font-medium">
                {item.used} trên {item.limit}
                {item.unit}
              </p>
              <Progress label={item.label} value={item.used / item.limit} />
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {PLANS.map((plan) => (
          <Card key={plan.id} className={plan.id === CURRENT_PLAN_ID ? "border-accent" : undefined}>
            <CardContent className="flex h-full flex-col gap-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-heading">{plan.name}</h2>
                {plan.id === CURRENT_PLAN_ID && <Badge tone="accent">Đang xem thử</Badge>}
              </div>
              <p className="text-xl font-medium">
                {formatPrice(plan.monthlyPriceUsd)}{" "}
                {plan.monthlyPriceUsd > 0 && <span className="text-sm font-normal text-faint">mỗi tháng</span>}
              </p>
              <p className="text-sm text-muted">{plan.audience}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <ButtonLink href="/pricing/" variant="secondary" className="justify-self-start">
        So sánh các gói
      </ButtonLink>
    </>
  );
}
