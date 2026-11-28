import Link from "next/link";
import type { ComponentProps } from "react";
import styles from "./Button.module.css";

type Variant = "gold" | "ivory" | "navy";

type Props = ComponentProps<typeof Link> & { variant?: Variant; size?: "md" | "lg" };

/** A link styled as a button. Site actions navigate, so buttons here are links. */
export function ButtonLink({ variant = "gold", size = "md", className, ...props }: Props) {
  return <Link {...props} className={[styles.button, styles[variant], styles[size], className].filter(Boolean).join(" ")} />;
}
