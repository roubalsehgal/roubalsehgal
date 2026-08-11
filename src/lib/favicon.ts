export function getFaviconUrl(domainOrUrl: string, size = 64) {
  let domain = domainOrUrl;

  try {
    if (domainOrUrl.includes("://")) {
      domain = new URL(domainOrUrl).hostname;
    }
  } catch {
    domain = domainOrUrl;
  }

  domain = domain.replace(/^www\./, "");
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=${size}`;
}
