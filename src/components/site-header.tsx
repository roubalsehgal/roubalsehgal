"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { LocalStatus } from "@/components/local-status";
import { Separator } from "@/components/ui/separator";
import { navLinks, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,backdrop-filter,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        scrolled
          ? "border-border/70 bg-background/70 shadow-[0_1px_0_0_rgba(0,0,0,0.03)] backdrop-blur-xl supports-[backdrop-filter]:bg-background/55"
          : "border-transparent bg-background/0"
      )}
    >
      <div className="mx-auto flex w-full max-w-[1000px] items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6 md:px-8">
        <Link
          href="/"
          className="nano-soft min-w-0 shrink text-base font-semibold tracking-tight text-foreground hover:opacity-75 sm:text-lg"
        >
          {siteConfig.name}
        </Link>

        <div className="flex items-center justify-end gap-x-3 text-sm text-muted-foreground sm:gap-x-4">
          <nav className="flex items-center gap-x-3 sm:gap-x-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nano-underline nano-soft hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Separator orientation="vertical" className="hidden h-3.5 md:block" />

          <div className="hidden md:block">
            <LocalStatus />
          </div>
        </div>
      </div>
    </header>
  );
}
