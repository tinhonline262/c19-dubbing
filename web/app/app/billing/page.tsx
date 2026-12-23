import type { Metadata } from "next";
import { BillingView } from "@/components/dashboard/billing-view";

export const metadata: Metadata = { title: "Gói và hạn mức" };

export default function BillingPage() {
  return <BillingView />;
}
