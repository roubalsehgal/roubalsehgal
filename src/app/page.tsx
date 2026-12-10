import Image from "next/image";
import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaMedium,
  FaRegFileLines,
  FaXTwitter,
} from "react-icons/fa6";
import { SiSubstack } from "react-icons/si";

import { rise, SiteChrome, type StyleVars } from "@/components/site-chrome";
import {
  products,
  productsFootnote,
  profile,
  profileSocials,
  sectionLabels,
  siteConfig,
  writing,
  type ProductStatus,
  type ProfileSocial,
  type WritingPlatform,
} from "@/data/site";
import { getFaviconUrl } from "@/lib/favicon";

import styles from "./home.module.css";

const socialIcons: Record<
  ProfileSocial["id"],
  { Icon: IconType; className: string }
> = {
  x: { Icon: FaXTwitter, className: styles.iconX },
  linkedin: { Icon: FaLinkedinIn, className: styles.iconLinkedin },
  github: { Icon: FaGithub, className: styles.iconGithub },
  instagram: { Icon: FaInstagram, className: styles.iconInstagram },
  email: { Icon: FaEnvelope, className: styles.iconEmail },
};

const platformInfo: Record<WritingPlatform, { Icon: IconType; label: string }> = {
  medium: { Icon: FaMedium, label: "Medium" },
  x: { Icon: FaXTwitter, label: "X" },
  linkedin: { Icon: FaLinkedinIn, label: "LinkedIn" },
  substack: { Icon: SiSubstack, label: "Substack" },
  other: { Icon: FaRegFileLines, label: "Article" },
};

const statusLabel: Record<ProductStatus, string> = {
  live: "Live",
  building: "Building",
  acquired: "Acquired",
};

const statusClass: Record<ProductStatus, string> = {
  live: styles.dotLive,
  building: styles.dotBuilding,
  acquired: styles.dotAcquired,
};

/** Renders text, turning [[word]] into a highlight (linked if a URL exists). */
function RichText({ text }: { text: string }) {
  const parts = text.split(/\[\[(.+?)\]\]/g);
  return (
    <>
      {parts.map((part, i): ReactNode => {
        if (i % 2 === 0) return part;
        const href = profile.links[part];
        return href ? (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.hl}
          >
            {part}
          </a>
        ) : (
          <span key={i} className={styles.hl}>
            {part}
          </span>
        );
      })}
    </>
  );
}

export default function Home() {
  return (
    <SiteChrome>
      <header className={`${styles.hero} ${rise}`}>
        <Image
          className={styles.avatar}
          src={siteConfig.portrait}
          alt={profile.name}
          width={368}
          height={424}
          priority
        />

        <div className={styles.heroText}>
          <h1 className={styles.headline}>
            {profile.headline[0]}
            <br />
            {profile.headline[1]}
          </h1>
          <p className={styles.tagline}>{profile.tagline}</p>
        </div>

        <Image
          className={styles.mountains}
          src="/mountains.png"
          alt=""
          width={1400}
          height={467}
          priority
        />
      </header>

      <main className={styles.grid}>
        <section
          id="about"
          className={`${styles.aboutArea} ${rise}`}
          style={{ "--d": "120ms" } as StyleVars}
        >
          <h2 className={styles.heading}>{sectionLabels.about}</h2>
          {profile.about.map((para, i) => (
            <p key={i} className={styles.body}>
              <RichText text={para} />
            </p>
          ))}
        </section>

        <section
          className={`${styles.socialsArea} ${rise}`}
          style={{ "--d": "160ms" } as StyleVars}
        >
          <h2 className={styles.heading}>{sectionLabels.socials}</h2>
          <ul className={styles.socials}>
            {profileSocials.map((s) => {
              const { Icon, className } = socialIcons[s.id];
              const isMail = s.href.startsWith("mailto:");
              return (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target={isMail ? undefined : "_blank"}
                    rel={isMail ? undefined : "noopener noreferrer"}
                    className={styles.social}
                  >
                    <span className={`${styles.socialIcon} ${className}`}>
                      <Icon aria-hidden />
                    </span>
                    <span className={styles.socialName}>{s.label}</span>
                    <span className={styles.socialMeta}>{s.meta}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>

        <section
          id="products"
          className={`${styles.productsArea} ${rise}`}
          style={{ "--d": "200ms" } as StyleVars}
        >
          <h2 className={styles.heading}>{sectionLabels.products}</h2>
          <ul className={styles.products}>
            {products.map((p) => (
              <li key={p.id}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.product}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className={styles.productIcon}
                    src={p.icon ?? getFaviconUrl(p.domain, 128)}
                    alt=""
                    width={44}
                    height={44}
                  />
                  <span className={styles.productText}>
                    <span className={styles.productName}>{p.name}</span>
                    <span className={styles.productMeta}>
                      {p.domain}
                      <span className={styles.sep}>•</span>
                      <span className={`${styles.dot} ${statusClass[p.status]}`} />
                      {statusLabel[p.status]}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {productsFootnote && (
            <p className={styles.footnote}>{productsFootnote}</p>
          )}
        </section>
      </main>

      {writing.length > 0 && (
        <section
          className={`${styles.writingRow} ${rise}`}
          style={{ "--d": "260ms" } as StyleVars}
        >
          <h2 className={styles.heading}>{sectionLabels.writing}</h2>
          <ul className={styles.writing}>
            {writing.map((w) => {
              const { Icon, label } = platformInfo[w.platform];
              return (
                <li key={w.href + w.title}>
                  <a
                    href={w.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.post}
                  >
                    <span className={styles.postTitle}>{w.title}</span>
                    <span className={styles.postMeta}>
                      <Icon aria-hidden />
                      {label}
                      {w.date && (
                        <>
                          <span className={styles.sep}>•</span>
                          {w.date}
                        </>
                      )}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </SiteChrome>
  );
}
