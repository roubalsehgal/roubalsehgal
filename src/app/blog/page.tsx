import type { Metadata } from "next";
import Link from "next/link";

import { SiteShell } from "@/components/site-shell";
import { getAllPosts } from "@/data/posts";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: siteConfig.blog.title,
  description: siteConfig.blog.description,
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <SiteShell>
      <section className="mt-8 sm:mt-10 md:mt-12">
        <h1 className="nano-text-in text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {siteConfig.blog.title}
        </h1>
        <p className="nano-text-in mt-3 max-w-2xl text-base leading-7 text-muted-foreground [animation-delay:60ms] sm:text-lg sm:leading-8">
          {siteConfig.blog.description}
        </p>

        <ul className="nano-stagger mt-8 divide-y divide-border/70 border-y border-border/70 sm:mt-10">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-8 sm:py-6"
              >
                <span className="nano-ink shrink-0 text-sm tabular-nums text-muted-foreground group-hover:text-foreground/65 sm:w-20">
                  {post.displayDate}
                </span>
                <span className="min-w-0">
                  <span className="nano-underline block text-lg font-medium tracking-tight text-foreground sm:text-xl">
                    {post.title}
                  </span>
                  <span className="nano-ink mt-2 block text-[15px] leading-7 text-muted-foreground group-hover:text-foreground/65 sm:text-base">
                    {post.excerpt}
                  </span>
                  <span className="mt-2 block text-sm text-muted-foreground/80">
                    {post.readingTime}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
