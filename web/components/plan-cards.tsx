import { Check } from "lucide-react";
import { BorderBeam } from "@/components/effects/border-beam";
import { Badge } from "@/components/ui/badge";
import { DotButton } from "@/components/ui/dot-button";
import { cn } from "@/lib/cn";
import { formatPrice, PLANS } from "@/lib/plans";

// Quy mô tăng dần từ gói trái sang gói phải; ba mảng màu trùng với mép ba cột bên dưới.
const SLOPE = "polygon(0 78%, 15% 75%, 33% 66%, 50% 53%, 67% 38%, 84% 21%, 100% 4%, 100% 100%, 0 100%)";
const DOTS = "radial-gradient(circle, currentColor 3px, transparent 3.5px) 0 0 / 10px 10px";

export function PlanCards() {
  return (
    <div>
      <div aria-hidden="true" className="hidden border-b md:block">
        <div className="grid h-44 grid-cols-3" style={{ clipPath: SLOPE }}>
          {["text-source", "text-accent", "text-muted"].map((color) => (
            <span key={color} className={color} style={{ background: DOTS }} />
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-3 md:divide-x">
        {PLANS.map((plan) => (
          <article
            key={plan.id}
            data-reveal
            className={cn(
              "frame-pad relative flex flex-col gap-6 border-b py-10 last:border-b-0 md:border-b-0",
              plan.isHighlighted && "bg-surface",
            )}
          >
            {plan.isHighlighted && <BorderBeam />}
            <div className="grid gap-2">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-title">{plan.name}</h3>
                {plan.isHighlighted && <Badge tone="accent">Dự kiến mở đầu tiên</Badge>}
              </div>
              <p className="min-h-12 text-muted">{plan.audience}</p>
            </div>
            <div className="grid gap-1">
              <p className={cn("w-fit font-display text-figure tabular-nums", plan.isHighlighted && "text-gradient")}>
                {formatPrice(plan.monthlyPriceUsd)}
              </p>
              <p className="text-sm text-faint">{plan.priceNote}</p>
            </div>
            <DotButton href={plan.action.href} tone={plan.isHighlighted ? "primary" : "ghost"} className="w-full justify-center">
              {plan.action.label}
            </DotButton>
            <ul className="grid gap-3 text-muted">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent-fg" />
                  {feature}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
