import Link from "next/link";
import { Picture } from "./Picture";
import { PrimaryNav } from "./PrimaryNav";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.masthead}>
        <span className={styles.rule} aria-hidden="true" />
        <Link href="/" className={styles.wordmark}>
          {/* Official American Legion emblem, resized from the supplied file only. */}
          <Picture name="legion-emblem" alt="" sizes="(min-width: 48rem) 64px, 48px" priority className={styles.emblem} />
          <span className={styles.text}>
            <span className={styles.name}>American Legion Post&nbsp;237</span>
            <span className={styles.place}>Pleasanton, California</span>
          </span>
        </Link>
        <span className={styles.rule} aria-hidden="true" />
      </div>
      <PrimaryNav />
    </header>
  );
}
