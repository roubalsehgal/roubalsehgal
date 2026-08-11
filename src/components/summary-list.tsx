import { ArrowUpRight } from "lucide-react";

import { summaryItems } from "@/data/site";
import { getFaviconUrl } from "@/lib/favicon";

export function SummaryList() {
  return (
    <section className="mt-9">
      <h2 className="nano-text-in text-[14px] font-medium tracking-[0.14em] text-muted-foreground uppercase [animation-delay:80ms]">
        Summary
      </h2>

      <ul className="nano-stagger mt-4 space-y-3">
        {summaryItems.map((item) => (
          <li
            key={item.id}
            className="relative pl-4 text-base leading-7 text-foreground/90 before:absolute before:top-[0.75em] before:left-0 before:size-1.5 before:rounded-full before:bg-muted-foreground/45 before:transition-opacity before:duration-300 hover:before:opacity-80"
          >
            {item.parts.map((part, index) => {
              if (part.type === "text") {
                return <span key={`${item.id}-${index}`}>{part.value}</span>;
              }

              return (
                <a
                  key={`${item.id}-${index}`}
                  href={part.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link mx-0.5 inline-flex items-center gap-1 font-medium text-foreground underline decoration-foreground/15 underline-offset-4 transition-[color,text-decoration-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:decoration-foreground/40"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getFaviconUrl(part.favicon ?? part.href)}
                    alt=""
                    width={14}
                    height={14}
                    className="size-3.5 rounded-[2px] transition-opacity duration-300 group-hover/link:opacity-90"
                  />
                  {part.value}
                  <ArrowUpRight
                    className="nano-arrow size-3.5 opacity-55"
                    aria-hidden
                  />
                </a>
              );
            })}
          </li>
        ))}
      </ul>
    </section>
  );
}
