import type { Resource } from "@/lib/content";
import { A } from "./A";
import styles from "./ResourceCard.module.css";

const telHref = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `tel:+1${digits}` : `tel:${digits}`;
};

/** An outside resource: what it is, and every way to reach it (call, text, web). */
export function ResourceCard({ resource: r }: { resource: Resource }) {
  return (
    <li className={styles.card}>
      <h3 className={styles.name}>{r.name}</h3>
      <p className={styles.description}>{r.description}</p>
      <ul role="list" className={styles.actions}>
        {r.phone && (
          <li>
            <A href={telHref(r.phone)} className={styles.action}>
              {r.phoneLabel ?? `Call ${r.phone}`}
            </A>
          </li>
        )}
        {r.sms && (
          <li>
            <A href={`sms:${r.sms}`} className={styles.action}>
              Text {r.sms}
            </A>
          </li>
        )}
        {r.url && (
          <li>
            <A href={r.url} className={styles.action}>
              {r.urlLabel ?? r.name}
            </A>
          </li>
        )}
      </ul>
    </li>
  );
}

export function ResourceList({ resources }: { resources: Resource[] }) {
  return (
    <ul role="list" className={styles.list}>
      {resources.map((r) => (
        <ResourceCard key={r.name} resource={r} />
      ))}
    </ul>
  );
}
