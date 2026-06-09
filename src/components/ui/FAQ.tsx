"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

interface Props {
  items: FAQItem[];
}

export default function FAQ({ items }: Props) {
  return (
    <section className="section">
      <div className="max-w-[1280px] mx-auto px-6">
        <h2 className="text-3xl font-semibold text-[var(--text-primary)] mb-12">
          Frequently asked questions
        </h2>

        <Accordion.Root type="single" collapsible className="max-w-3xl space-y-2">
          {items.map((item, i) => (
            <Accordion.Item
              key={i}
              value={`item-${i}`}
              className="border border-[var(--border-subtle)] rounded-xl overflow-hidden bg-white"
            >
              <Accordion.Trigger className="group flex w-full items-center justify-between px-6 py-4 text-left hover:bg-[var(--bg-secondary)] transition-colors">
                <span className="text-sm font-medium text-[var(--text-primary)]">{item.q}</span>
                <ChevronDown
                  size={16}
                  className="flex-shrink-0 text-[var(--text-tertiary)] group-data-[state=open]:rotate-180 transition-transform"
                />
              </Accordion.Trigger>
              <Accordion.Content className="overflow-hidden data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:slide-out-to-top-1 data-[state=open]:slide-in-from-top-1">
                <p className="px-6 pb-4 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.a}
                </p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
