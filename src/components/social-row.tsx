"use client";

import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  XIcon,
} from "@/components/social-icons";
import { buttonVariants } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { socialLinks } from "@/data/site";
import { cn } from "@/lib/utils";

const socialIcons = {
  email: MailIcon,
  x: XIcon,
  instagram: InstagramIcon,
  github: GithubIcon,
  linkedin: LinkedinIcon,
} as const;

export function SocialRow() {
  return (
    <TooltipProvider delay={150}>
      <div className="nano-stagger mt-8 flex items-center gap-0.5 sm:mt-9">
        {socialLinks.map((link) => {
          const Icon = socialIcons[link.id];
          const isMail = link.href.startsWith("mailto:");

          return (
            <Tooltip key={link.id}>
              <TooltipTrigger
                render={
                  <a
                    href={link.href}
                    target={isMail ? undefined : "_blank"}
                    rel={isMail ? undefined : "noopener noreferrer"}
                    aria-label={link.label}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" }),
                      "nano-soft relative z-10 text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Icon className="size-[18px] transition-transform duration-200" />
                  </a>
                }
              />
              <TooltipContent side="top" sideOffset={8} className="z-[100]">
                {link.label}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  );
}
