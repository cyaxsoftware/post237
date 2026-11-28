// Joining the Post: dues, application and eligibility. Interim source until Supabase (#16).
import type { z } from "zod";
import type { Membership } from "@/lib/content/schema";

export const membership: z.input<typeof Membership> = {
  dues: { amount: 45, period: "year" },
  applicationUrl: "https://forms.gle/ihdGnmg7bYwosnyJA",
  contactRole: "Post Adjutant",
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
  verification:
    "The Post Adjutant verifies each new member's service with a copy of a DD-214 or other qualifying discharge document. After you apply, the Adjutant will contact you to arrange this.",
  links: [
    { label: "The American Legion membership FAQ", url: "https://www.legion.org/faq" },
    {
      label: "Request your military service records (National Archives)",
      url: "https://www.archives.gov/veterans/military-service-records",
    },
  ],
  verify: [
    "Dues: $45 a year, as published on the current site.",
    "Who owns the Google Form membership application and where submissions go.",
    "How the Adjutant collects and verifies service documents (in person, secure upload, other).",
  ],
};
