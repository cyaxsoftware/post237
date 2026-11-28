import type { AnchorHTMLAttributes } from "react";

/** True for links that leave the site (http/https). Phone, email and on-site links are not external. */
export const isExternal = (href?: string) => !!href && /^https?:\/\//i.test(href);

/**
 * The site's plain anchor. External links open in a new tab with a hidden note for
 * screen-reader users; everything else (tel:, mailto:, on-page) behaves normally.
 */
export function A({ href, children, rel, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (!isExternal(href)) {
    return (
      <a href={href} rel={rel} {...props}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel={["noopener", "noreferrer", rel].filter(Boolean).join(" ")} {...props}>
      {children}
      <span className="visually-hidden">{" (opens in a new tab)"}</span>
    </a>
  );
}
