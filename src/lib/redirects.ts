/**
 * Legacy Weebly URLs and where they go on the new site (docs/reference/Post237-Website-Audit.md).
 * Used by next.config.ts; tests check every source is covered and every destination exists.
 *
 * permanent: true  -> 308 permanent redirect (search engines move their index to the new page)
 * permanent: false -> 307 temporary redirect, for pages awaiting an owner decision (see issue #15)
 */
export type LegacyRedirect = { source: string; destination: string; permanent: boolean; note: string };

export const legacyRedirects: LegacyRedirect[] = [
  { source: "/index.html", destination: "/", permanent: true, note: "Homepage" },
  { source: "/our-history.html", destination: "/about/history", permanent: true, note: "History" },
  { source: "/membership.html", destination: "/join", permanent: true, note: "Consolidated join page" },
  { source: "/join.html", destination: "/join", permanent: true, note: "Consolidated join page" },
  {
    source: "/post-237-new-member-info.html",
    destination: "/join/new-members",
    permanent: true,
    note: "New Member Guide",
  },
  { source: "/post-officers.html", destination: "/about/officers", permanent: true, note: "Officers" },
  { source: "/where-we-donate.html", destination: "/donate/impact", permanent: true, note: "Community Impact" },
  { source: "/past-events.html", destination: "/events/archive", permanent: true, note: "Past Events" },
  {
    source: "/pleasanton-veterans-memorial.html",
    destination: "/about/veterans-memorial",
    permanent: true,
    note: "Pioneer Cemetery memorial",
  },
  { source: "/calendar.html", destination: "/events", permanent: true, note: "Events" },
  { source: "/paypal.html", destination: "/donate", permanent: true, note: "Consolidated donate page" },
  { source: "/venmo.html", destination: "/donate", permanent: true, note: "Consolidated donate page" },
  { source: "/w6tal.html", destination: "/programs/amateur-radio", permanent: true, note: "Amateur Radio Club" },
  { source: "/vso.html", destination: "/veteran-assistance", permanent: true, note: "Get Help" },
  { source: "/scholarship.html", destination: "/programs/scholarship", permanent: true, note: "Scholarship" },
  {
    source: "/oratorical-contest.html",
    destination: "/programs/oratorical",
    permanent: true,
    note: "Oratorical Contest",
  },
  {
    source: "/boys--girls-state.html",
    destination: "/programs/boys-girls-state",
    permanent: true,
    note: "Boys & Girls State",
  },
  { source: "/honor-guard.html", destination: "/services/honor-guard", permanent: true, note: "Honor Guard" },
  {
    source: "/flag-retirement.html",
    destination: "/services/flag-retirement",
    permanent: true,
    note: "Flag Retirement",
  },
  {
    source: "/veteran-service-officers.html",
    destination: "/veteran-assistance",
    permanent: true,
    note: "Get Help (directory merged)",
  },
  {
    source: "/vehicles.html",
    destination: "/donate",
    permanent: false,
    note: "Interim: vehicle donations pending Finance Officer decision",
  },
  {
    source: "/store/c1/Featured_Products.html",
    destination: "/donate",
    permanent: false,
    note: "Interim: store keep-or-retire decision pending",
  },
  {
    source: "/store/p2/Proud_to_be_a_Veteran_Tee_Shirt.html",
    destination: "/donate",
    permanent: false,
    note: "Interim: store keep-or-retire decision pending",
  },
  {
    source: "/store/p4/Proud_to_be_an_American.html",
    destination: "/donate",
    permanent: false,
    note: "Interim: store keep-or-retire decision pending",
  },
];
