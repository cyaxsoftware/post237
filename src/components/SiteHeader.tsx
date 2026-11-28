import Link from "next/link";
import { PrimaryNav } from "./PrimaryNav";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.masthead}>
        <span className={styles.rule} aria-hidden="true" />
        <Link href="/" className={styles.wordmark}>
          <span className={styles.name}>American Legion Post 237</span>
          <span className={styles.place}>Pleasanton, California</span>
        </Link>
        <span className={styles.rule} aria-hidden="true" />
      </div>
      <PrimaryNav />
    </header>
  );
}
