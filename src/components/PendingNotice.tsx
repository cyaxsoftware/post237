import type { ReactNode } from "react";
import styles from "./PendingNotice.module.css";

/** A visible note that details on the page still await Post approval. Remove by approving the content. */
export function PendingNotice({ children }: { children: ReactNode }) {
  return (
    <p className={styles.notice} role="note">
      <span className={styles.label}>Preview</span> {children}
    </p>
  );
}
