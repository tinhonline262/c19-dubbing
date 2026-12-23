import type { Metadata } from "next";
import { WorkersView } from "@/components/dashboard/workers-view";

export const metadata: Metadata = { title: "Máy xử lý" };

export default function WorkersPage() {
  return <WorkersView />;
}
