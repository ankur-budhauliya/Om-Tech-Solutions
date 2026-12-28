"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { ServiceFaq } from "@/data/services";

export function ServiceDetailFaq({ items }: { items: ServiceFaq[] }) {
  return (
    <Accordion type="single" collapsible className="w-full border-t border-hairline">
      {items.map((item, idx) => (
        <AccordionItem key={item.question} value={`faq-${idx}`}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
