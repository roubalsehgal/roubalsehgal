import { ArrowUpRight } from "lucide-react";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { projects } from "@/data/site";
import { getFaviconUrl } from "@/lib/favicon";

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-24">
      <h2 className="nano-text-in text-[14px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
        Side Projects
      </h2>

      <ul className="nano-stagger mt-5 space-y-6">
        {projects.map((project) => (
          <li key={project.id}>
            <HoverCard>
              <HoverCardTrigger
                render={
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
                  />
                }
              >
                <span className="nano-icon-pop mt-0.5 size-9 shrink-0 overflow-hidden rounded-md border border-border/80 bg-muted p-0.5 transition-[border-color,opacity] duration-300 group-hover:border-border group-hover:opacity-95">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getFaviconUrl(project.favicon, 128)}
                    alt=""
                    width={36}
                    height={36}
                    className="size-full object-contain"
                  />
                </span>

                <span className="min-w-0">
                  <span className="inline-flex items-center gap-1 text-base font-medium text-foreground">
                    <span className="nano-underline">{project.name}</span>
                    <ArrowUpRight
                      className="nano-arrow size-3.5 opacity-45"
                      aria-hidden
                    />
                  </span>
                  <span className="nano-ink mt-1 block text-[15px] leading-6 text-muted-foreground group-hover:text-foreground/68">
                    {project.description}
                  </span>
                </span>
              </HoverCardTrigger>
              <HoverCardContent className="w-72" side="top">
                <p className="text-sm font-medium">{project.name}</p>
                <p className="mt-1 text-sm leading-5 text-muted-foreground">
                  {project.description}
                </p>
              </HoverCardContent>
            </HoverCard>
          </li>
        ))}
      </ul>
    </section>
  );
}
