import type { Metadata } from "next";
import { OverviewView } from "@/components/dashboard/overview-view";

export const metadata: Metadata = { title: "Tổng quan" };

export default function OverviewPage() {
  return <OverviewView />;
}
