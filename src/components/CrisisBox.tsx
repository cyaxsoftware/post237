import type { Resource } from "@/lib/content";
import { A } from "./A";
import styles from "./CrisisBox.module.css";

/** The immediate-help box: 911 first, then the Veterans Crisis Line's call, text and chat options. */
export function CrisisBox({ line }: { line: Resource }) {
  return (
    <section className={styles.box} aria-labelledby="crisis-title">
      <h2 id="crisis-title" className={styles.title}>
        Need help right now?
      </h2>
      <p className={styles.emergency}>
        If you or someone else is in immediate danger, <A href="tel:911">call 911</A>.
      </p>
      <p className={styles.line}>
        <strong>{line.name}:</strong> {line.description}
      </p>
      <ul role="list" className={styles.actions}>
        {line.phone && (
          <li>
            <A href={`tel:${line.phone}`} className={styles.action}>
              {line.phoneLabel ?? `Call ${line.phone}`}
            </A>
          </li>
        )}
        {line.sms && (
          <li>
            <A href={`sms:${line.sms}`} className={styles.action}>
              Text {line.sms}
            </A>
          </li>
        )}
        {line.url && (
          <li>
            <A href={line.url} className={styles.action}>
              {line.urlLabel ?? "Chat online"}
            </A>
          </li>
        )}
      </ul>
    </section>
  );
}
