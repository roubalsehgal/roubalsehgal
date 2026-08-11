import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ShareButton } from "@/components/share-button";
import { SiteShell } from "@/components/site-shell";
import { getAllPosts, getPostBySlug } from "@/data/posts";
import { siteConfig } from "@/data/site";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Post not found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <SiteShell>
      <article className="mt-6 w-full md:mt-10">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/blog"
            className="nano-soft text-sm text-muted-foreground hover:text-foreground"
          >
            &lt; Blog
          </Link>
          <p className="nano-text-in text-right text-sm text-muted-foreground">
            {post.longDate}
          </p>
        </div>

        <header className="mt-8 sm:mt-10">
          <p className="nano-text-in text-sm text-muted-foreground [animation-delay:40ms]">
            {post.category}
          </p>
          <h1 className="nano-text-in mt-3 text-3xl font-semibold tracking-tight text-foreground [animation-delay:80ms] sm:text-4xl sm:leading-[1.15] md:text-5xl">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 sm:mt-8">
            <div className="flex items-center gap-2.5">
              <Image
                src={siteConfig.portrait}
                alt={siteConfig.name}
                width={32}
                height={32}
                className="size-8 rounded-full object-cover"
              />
              <p className="text-sm text-muted-foreground">
                by {siteConfig.name}
              </p>
            </div>

            <ShareButton title={post.title} slug={post.slug} />
          </div>
        </header>

        <div className="nano-stagger mt-8 space-y-5 border-t border-border/70 pt-8 sm:space-y-6 sm:pt-10">
          {post.content.map((paragraph) => (
            <p
              key={paragraph.slice(0, 48)}
              className="text-base leading-7 text-foreground/90 sm:text-lg sm:leading-8"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </SiteShell>
  );
}
