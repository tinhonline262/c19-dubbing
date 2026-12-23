"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { Plus } from "lucide-react";
import type { ReactNode } from "react";

interface AccordionProps {
  items: readonly { id: string; title: string; content: ReactNode }[];
}

export function Accordion({ items }: AccordionProps) {
  return (
    <AccordionPrimitive.Root className="border-t">
      {items.map((item) => (
        <AccordionPrimitive.Item key={item.id} value={item.id} className="border-b">
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-6 py-4 text-left text-lead font-medium transition-colors hover:text-accent-fg">
              {item.title}
              <Plus
                aria-hidden="true"
                className="size-4 shrink-0 text-faint transition-transform duration-300 ease-out group-data-panel-open:rotate-45"
              />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-300 ease-out data-ending-style:h-0 data-starting-style:h-0">
            <div className="max-w-[65ch] pb-6 leading-relaxed text-muted">{item.content}</div>
          </AccordionPrimitive.Panel>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
