import Link from "next/link";
import type { ComponentProps } from "react";
import { A, isExternal } from "./A";
import styles from "./Button.module.css";

type Variant = "gold" | "ivory" | "navy";

type Props = ComponentProps<typeof Link> & { variant?: Variant; size?: "md" | "lg" };

/** A link styled as a button. Site actions navigate, so buttons here are links. External ones open in a new tab. */
export function ButtonLink({ variant = "gold", size = "md", className, href, ...props }: Props) {
  const cls = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(" ");
  if (typeof href === "string" && (isExternal(href) || href.startsWith("mailto:") || href.startsWith("tel:"))) {
    const { children, id, title } = props;
    return (
      <A href={href} className={cls} id={id} title={title} aria-current={props["aria-current"]}>
        {children}
      </A>
    );
  }
  return <Link href={href} {...props} className={cls} />;
}
