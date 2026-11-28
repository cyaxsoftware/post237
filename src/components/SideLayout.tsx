import type { ReactNode } from "react";
import styles from "./SideLayout.module.css";

/**
 * Two-column page body: long-form content with a side panel of key facts and actions.
 * On phones the panel comes first so the essentials are visible without scrolling.
 */
export function SideLayout({ panel, panelLabel, children }: { panel: ReactNode; panelLabel: string; children: ReactNode }) {
  return (
    <div className={`page ${styles.layout}`}>
      <aside className={styles.panel} aria-label={panelLabel}>
        {panel}
      </aside>
      <div className={`prose ${styles.body}`}>{children}</div>
    </div>
  );
}

export function PanelSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{title}</h2>
      {children}
    </section>
  );
}
