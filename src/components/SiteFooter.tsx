import Link from "next/link";
import { getSite } from "@/lib/content";
import { ButtonLink } from "./Button";
import styles from "./SiteFooter.module.css";

const tel = (phone: string) => `tel:+1${phone.replace(/\D/g, "")}`;

export async function SiteFooter() {
  const site = await getSite();
  const { address: a, mailingAddress: m } = site;

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <Link href="/visit" className={styles.visit}>
          Visit &amp; Contact
        </Link>
        <p className={styles.identity}>
          {site.name} · {site.city}
        </p>
        <ButtonLink href="/donate" className={styles.donate}>
          Donate
        </ButtonLink>
      </div>

      <div className={styles.details}>
        <section aria-labelledby="footer-visit">
          <h2 id="footer-visit" className={styles.heading}>
            {site.building}
          </h2>
          <address className={styles.address}>
            {a.street}
            <br />
            {a.city}, {a.state} {a.zip}
          </address>
          <p>
            <a href={site.mapUrl}>Directions</a> · {site.entrance}
          </p>
        </section>

        <section aria-labelledby="footer-contact">
          <h2 id="footer-contact" className={styles.heading}>
            Contact
          </h2>
          <p>
            <a href={tel(site.phone)}>{site.phone}</a>
            {site.email && (
              <>
                <br />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </>
            )}
          </p>
          <p>
            Mail: {m.line1}, {m.city}, {m.state} {m.zip}
          </p>
        </section>

        <section aria-labelledby="footer-follow">
          <h2 id="footer-follow" className={styles.heading}>
            Follow the Post
          </h2>
          <ul role="list" className={styles.social}>
            {site.social.map((s) => (
              <li key={s.network}>
                <a href={s.url} rel="noopener">
                  {s.network}
                  <span className={styles.handle}> {s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className={styles.legal}>
        <p>
          © {new Date().getFullYear()} {site.name}, Pleasanton, California.
        </p>
        <Link href="/privacy">Privacy</Link>
      </div>
    </footer>
  );
}
