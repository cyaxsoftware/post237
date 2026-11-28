// Post officers. Interim source until Supabase (#16).
import type { z } from "zod";
import type { Officers } from "@/lib/content/schema";

export const officers: z.input<typeof Officers> = {
  reviewedOn: "2026-11-28",
  current: [
    { role: "Commander", name: "Bob Gast" },
    { role: "1st Vice Commander", name: "Harry Sherinian" },
    { role: "2nd Vice Commander", name: "Ed Montano" },
    { role: "Adjutant", name: "Ashley Harkness Jr." },
    { role: "Finance Officer", name: "Phil Weiss" },
    { role: "Historian", name: "Fenton Kramer" },
    { role: "Service Officer", name: "Brian Laurence" },
    { role: "Chaplain", name: "Dave Harding" },
    { role: "Sergeant-at-Arms", name: "Bobby Thompson" },
    { role: "Junior Past Commander", name: "Phil Cazella" },
  ],
  pastCommanders: [
    "Phillip Cazella",
    "Gregory Clune",
    "Dale Bowman",
    'William "Bill" Danko',
    'Carlton "Buddy" Loggins',
    'William "Bill" Kleist',
    "Richard Ghera",
  ],
  pastCommandersComplete: false,
  verify: [
    "Adjutant to confirm the current roster and each officer's term.",
    "Historian to complete the past commanders list (the current site's list is cut off).",
  ],
};
