import Link from "next/link";

import { getAllPosts } from "@/data/posts";

export function BlogSection() {
  const posts = getAllPosts().slice(0, 4);

  return (
    <section id="blog" className="scroll-mt-24">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="nano-text-in text-[14px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
          Blog
        </h2>
        <Link
          href="/blog"
          className="nano-underline nano-soft text-sm text-muted-foreground hover:text-foreground"
        >
          View all
        </Link>
      </div>

      <ul className="nano-stagger mt-5 space-y-4">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="group grid grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-2 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-3"
            >
              <span className="nano-ink text-sm tabular-nums text-muted-foreground group-hover:text-foreground/65">
                {post.displayDate}
              </span>
              <span className="text-[15px] text-foreground sm:text-base">
                <span className="nano-underline">{post.title}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
