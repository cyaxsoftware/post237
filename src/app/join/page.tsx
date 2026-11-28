import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { PageMasthead } from "@/components/PageMasthead";
import { PanelSection, SideLayout } from "@/components/SideLayout";
import { getMembership, getSite } from "@/lib/content";

export const metadata: Metadata = {
  title: "Join",
  description:
    "Who can join American Legion Post 237, annual dues, how to apply, and how the Post verifies military service.",
};

const tel = (phone: string) => `tel:+1${phone.replace(/\D/g, "")}`;

export default async function JoinPage() {
  const [m, site] = await Promise.all([getMembership(), getSite()]);

  return (
    <>
      <PageMasthead eyebrow="Join" title="Join American Legion Post 237">
        <p>
          Serve with fellow veterans in Pleasanton: support local veterans and families, sponsor youth programs, and
          keep the Post&apos;s traditions going. Joining takes a short application and annual dues.
        </p>
      </PageMasthead>

      <SideLayout
        panelLabel="Apply"
        panel={
          <>
            <PanelSection title="Ready to join?">
              <p>
                Annual dues: <strong>${m.dues.amount}</strong>
              </p>
              <p>
                <ButtonLink href={m.applicationUrl} size="lg">
                  Apply online
                </ButtonLink>
              </p>
              <p>The application opens a Google Form. It does not ask for your discharge papers.</p>
            </PanelSection>
            <PanelSection title="Questions?">
              <p>Contact the {m.contactRole}:</p>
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
                Or meet us first at <Link href="/visit">Saturday coffee</Link>.
              </p>
            </PanelSection>
          </>
        }
      >
        <section aria-labelledby="eligible-title">
          <h2 id="eligible-title" className="section-title">
            Who can join
          </h2>
          <p>{m.eligibility.summary}</p>
          <p>Eligible periods of service:</p>
          <ul>
            {m.eligibility.periods.map((p) => (
              <li key={p.from}>
                {p.from} to {p.to}
              </li>
            ))}
          </ul>
          <p>All branches are eligible:</p>
          <ul>
            {m.eligibility.branches.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="how-title">
          <h2 id="how-title" className="section-title">
            How to join
          </h2>
          <ol>
            <li>Check that you are eligible (above).</li>
            <li>
              <a href={m.applicationUrl}>Complete the online application</a>.
            </li>
            <li>The {m.contactRole} contacts you to verify your service.</li>
            <li>Pay your annual dues of ${m.dues.amount}. The {m.contactRole} will explain how.</li>
          </ol>
        </section>

        <section aria-labelledby="verify-title">
          <h2 id="verify-title" className="section-title">
            How we verify service
          </h2>
          <p>{m.verification}</p>
          <p>
            <strong>Please don&apos;t send discharge papers by email or through the application.</strong> They contain
            personal information. The {m.contactRole} will tell you how to share them securely.
          </p>
          <p>
            Need a copy of your DD-214? <a href={m.links[1]?.url}>Request your records from the National Archives</a>.
          </p>
        </section>

        <section aria-labelledby="new-title">
          <h2 id="new-title" className="section-title">
            Already joined?
          </h2>
          <p>
            Welcome aboard. The <Link href="/join/new-members">New Member Guide</Link> covers meetings, coffee, covers
            and who to ask.
          </p>
          <p>
            More about membership: <a href={m.links[0]?.url}>{m.links[0]?.label}</a>.
          </p>
        </section>
      </SideLayout>
    </>
  );
}
