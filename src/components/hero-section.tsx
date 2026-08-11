import Image from "next/image";

import { SocialRow } from "@/components/social-row";
import { SummaryList } from "@/components/summary-list";
import { intro, siteConfig } from "@/data/site";

export function HeroSection() {
  return (
    <section className="mt-8 grid items-start gap-8 sm:mt-10 sm:gap-10 md:mt-14 md:grid-cols-[minmax(0,1fr)_240px] md:gap-14">
      <div className="order-2 min-w-0 md:order-1">
        <p className="nano-text-in max-w-xl text-base leading-7 text-foreground/90 sm:text-lg sm:leading-8">
          {intro}
        </p>
        <SummaryList />
        <SocialRow />
      </div>

      <div className="animate-fade-up order-1 justify-self-center [animation-delay:60ms] md:order-2 md:justify-self-end">
        <div className="group overflow-hidden rounded-2xl bg-muted ring-1 ring-black/5 transition-[box-shadow,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-sm">
          <Image
            src={siteConfig.portrait}
            alt={`${siteConfig.name} portrait`}
            width={480}
            height={560}
            priority
            className="aspect-[5/6] w-[180px] object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] sm:w-[220px] md:w-[240px]"
          />
        </div>
      </div>
    </section>
  );
}
