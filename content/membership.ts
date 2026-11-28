// Joining the Post. Interim source until Supabase (#16).
//
// New members join online through National, then email the Post to transfer to Post 237.
// The membership team follows up, the Post votes them in, and the Adjutant files the MDF.
import type { z } from "zod";
import type { Membership } from "@/lib/content/schema";

export const membership: z.input<typeof Membership> = {
  joinUrl: "https://www.legion.org/join",
  contactRole: "membership team",
  transfer: {
    subject: "Transfer request – Post 237",
    fields: ["Name", "Legion membership number", "Current post (if any)", "City", "Phone", "Email"],
  },
  eligibility: {
    summary:
      "You are eligible if you served at least one day of active military duty during an eligible period and were honorably discharged, or are serving honorably now.",
    periods: [
      { from: "April 6, 1917", to: "November 11, 1918" },
      { from: "December 7, 1941", to: "today" },
    ],
    branches: [
      "U.S. Army",
      "U.S. Navy",
      "U.S. Air Force",
      "U.S. Marine Corps",
      "U.S. Coast Guard",
      "U.S. Space Force",
      "U.S. Merchant Marine (December 7, 1941 to August 15, 1945 only)",
    ],
  },
  links: [
    { label: "The American Legion membership FAQ", url: "https://www.legion.org/faq" },
    {
      label: "Request your military service records (National Archives)",
      url: "https://www.archives.gov/veterans/military-service-records",
    },
  ],
  verify: [
    "Whether veterans can choose Post 237 when joining at legion.org/join, or always land in a headquarters post first.",
    "Finance Officer: effect on the Post's share of dues for members who join through National, then transfer.",
  ],
};
