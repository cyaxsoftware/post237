import Link from "next/link";
import type { Occurrence } from "@/lib/content";
import { formatDateShort, formatTimeRange } from "@/lib/format";
import styles from "./EventList.module.css";

const STATUS_LABEL = { cancelled: "Cancelled", rescheduled: "Rescheduled" } as const;

/** Ruled list of event occurrences, shared by the homepage, Visit and Events. */
type Props = {
  occurrences: Occurrence[];
  empty: React.ReactNode;
  /** Link each row to its event page. Off on the event page itself. */
  linked?: boolean;
};

export function EventList({ occurrences, empty, linked = true }: Props) {
  if (occurrences.length === 0) return <p className={styles.empty}>{empty}</p>;

  return (
    <ul role="list" className={styles.list}>
      {occurrences.map((o) => {
        const time = formatTimeRange(o.start, o.end);
        return (
          <li key={`${o.slug}-${o.originalDate}`} className={styles.item} data-status={o.status}>
            <Row href={linked ? `/events/${o.slug}` : undefined}>
              <span className={styles.title}>{o.title}</span>
              <span className={styles.meta}>
                <time dateTime={o.start ? `${o.date}T${o.start}` : o.date}>
                  {formatDateShort(o.date)}
                  {time && `, ${time}`}
                </time>
                <span className={styles.audience} data-audience={o.audience}>
                  {o.audience === "members" ? "Members" : "Open to the public"}
                </span>
                {o.status !== "scheduled" && <span className={styles.status}>{STATUS_LABEL[o.status]}</span>}
              </span>
              {linked && (
                <span className={styles.chevron} aria-hidden="true">
                  ›
                </span>
              )}
            </Row>
          </li>
        );
      })}
    </ul>
  );
}

function Row({ href, children }: { href?: string; children: React.ReactNode }) {
  return href ? (
    <Link href={href} className={styles.link}>
      {children}
    </Link>
  ) : (
    <div className={styles.link}>{children}</div>
  );
}
