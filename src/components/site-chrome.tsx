import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { profile } from "@/data/site";

import styles from "./site-chrome.module.css";

/** Inline style that sets CSS custom properties, e.g. { "--d": "120ms" }. */
export type StyleVars = CSSProperties & Record<`--${string}`, string | number>;

/** Class names for the shared fade-up entrance. */
export const rise = styles.rise;

/**
 * Page frame: background, fonts, width, top bar and footer.
 * On desktop it fills exactly one screen, so the page never scrolls.
 */
export function SiteChrome({ children }: { children: ReactNode }) {
  const year = new Date().getFullYear();

  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <nav className={styles.nav}>
          <Link href="/" className={styles.brand}>
            {profile.name}
          </Link>
          <Link href="/" className={styles.navLink} aria-current="page">
            home
          </Link>
        </nav>

        <div className={styles.main}>{children}</div>

        <footer className={styles.footer}>
          <span>
            © {profile.name} {year}
          </span>
        </footer>
      </div>
    </div>
  );
}
