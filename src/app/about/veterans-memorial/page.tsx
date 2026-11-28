import type { Metadata } from "next";
import Link from "next/link";
import { A } from "@/components/A";
import { PageMasthead } from "@/components/PageMasthead";
import { findImage, Picture } from "@/components/Picture";
import { PanelSection, SideLayout } from "@/components/SideLayout";
import { getAbout } from "@/lib/content";
import { formatDate } from "@/lib/format";
import styles from "../pages.module.css";

export const metadata: Metadata = {
  title: "Pleasanton Veterans Memorial",
  description:
    "The Pleasanton Veterans Memorial at Pioneer Cemetery, dedicated November 12, 2016, honors the veterans of Pleasanton.",
};

export default async function VeteransMemorialPage() {
  const { memorial: m } = await getAbout();
  const image = findImage("feature-memorial");

  return (
    <>
      <PageMasthead eyebrow="About" title="Pleasanton Veterans Memorial">
        <p>At Pleasanton Pioneer Cemetery, honoring the veterans of Pleasanton.</p>
      </PageMasthead>

      <SideLayout
        panelLabel="Visit the memorial"
        panel={
          <PanelSection title="Visit the memorial">
            <dl className={styles.facts}>
              <dt>Where</dt>
              <dd>
                {m.location.name}
                <br />
                {m.location.address}
                <br />
                <A href={m.location.mapUrl}>Map and directions</A>
              </dd>
              <dt>Dedicated</dt>
              <dd>
                <time dateTime={m.dedicated}>{formatDate(m.dedicated)}</time>
              </dd>
            </dl>
          </PanelSection>
        }
      >
        {image && (
          <Picture
            name={image}
            alt="Small U.S. flags in the grass of a quiet cemetery at sunset."
            sizes="(min-width: 64rem) 46rem, 100vw"
            priority
            className={styles.feature}
          />
        )}
        <p>{m.intro}</p>
        <p>{m.visit}</p>
        {m.gallery && (
          <p>
            <A href={m.gallery.url}>{m.gallery.label}</A>
          </p>
        )}
        <p className={styles.note}>
          Not to be confused with the Veterans Memorial Building on Main Street, the Post&apos;s home.{" "}
          <Link href="/visit">Visit the Post</Link>.
        </p>
        <p>
          <Link href="/about" className="more-link">
            <span aria-hidden="true">‹</span> About the Post
          </Link>
        </p>
      </SideLayout>
    </>
  );
}
