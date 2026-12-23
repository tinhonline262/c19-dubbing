"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import type { ReactNode } from "react";

interface TabsProps {
  label: string;
  tabs: readonly { value: string; label: string; content: ReactNode }[];
}

export function Tabs({ label, tabs }: TabsProps) {
  return (
    <TabsPrimitive.Root defaultValue={tabs[0]?.value}>
      <TabsPrimitive.List aria-label={label} className="no-scrollbar relative flex gap-1 overflow-x-auto border-b">
        {tabs.map((tab) => (
          <TabsPrimitive.Tab
            key={tab.value}
            value={tab.value}
            className="h-11 px-3 text-sm whitespace-nowrap text-muted transition-colors -outline-offset-2 hover:text-ink data-active:text-ink"
          >
            {tab.label}
          </TabsPrimitive.Tab>
        ))}
        <TabsPrimitive.Indicator className="absolute bottom-0 left-0 h-0.5 w-(--active-tab-width) translate-x-(--active-tab-left) bg-accent transition-all duration-200 ease-out" />
      </TabsPrimitive.List>
      {tabs.map((tab) => (
        <TabsPrimitive.Panel key={tab.value} value={tab.value} className="pt-6">
          {tab.content}
        </TabsPrimitive.Panel>
      ))}
    </TabsPrimitive.Root>
  );
}
