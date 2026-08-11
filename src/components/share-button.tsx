import { XIcon } from "@/components/social-icons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ShareButtonProps = {
  title: string;
  slug: string;
};

export function ShareButton({ title, slug }: ShareButtonProps) {
  const url = `https://roubalsehgal.com/blog/${slug}`;
  const href = `https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        buttonVariants({ variant: "outline", size: "sm" }),
        "nano-soft h-8 rounded-full px-3.5 text-muted-foreground hover:text-foreground"
      )}
    >
      <XIcon className="size-3.5" />
      Share
    </a>
  );
}
