import { PageEnter } from "@/components/page-enter";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <PageEnter>
        <SiteHeader />
      </PageEnter>

      <PageEnter delay={90} className="mx-auto flex w-full max-w-[1000px] flex-1 flex-col px-4 pt-2 pb-4 sm:px-6 sm:pb-5 md:px-8 md:pb-6">
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </PageEnter>
    </div>
  );
}
