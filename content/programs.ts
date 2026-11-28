// Program records: the single source for status, deadlines and application links wherever a
// program appears. Interim source until Supabase (#16).
//
// Program owners set `status`: open | closed | awaiting-dates | ongoing.
// An open program whose cycle.deadline has passed automatically shows as closed.
import type { z } from "zod";
import type { Program } from "@/lib/content/schema";

export const programs: z.input<typeof Program>[] = [
  {
    slug: "amateur-radio",
    name: "Amateur Radio Club (W6TAL)",
    summary:
      "The Post 237 Amateur Radio Club meets weekly at the hall and runs a weekly on-air Veterans Net on the W6CX repeater.",
    audience:
      "Regular membership is open to members in good standing of The American Legion, American Legion Auxiliary or Sons of The American Legion. All amateur radio operators are welcome to come and learn.",
    status: "ongoing",
    owner: "Club President and Trustee",
    contact: { name: "Bob Gast (NX6RG)", role: "Club President and Trustee" },
    verify: ["Club review of meetup, net and repeater details."],
  },
  {
    slug: "scholarship",
    name: "Scholarship",
    summary:
      "Up to $500 toward college application fees and SAT or ACT costs for children of veterans who are applying to college.",
    audience: "Children of U.S. military veterans from Pleasanton, Dublin or San Ramon who are applying to college.",
    status: "open",
    cycle: { label: "Request in the same calendar year as the expense" },
    nextStep: { label: "Apply for the scholarship", url: "https://forms.gle/AuK29HrfVSaXwGrbA" },
    owner: "Scholarship program lead",
    verify: [
      "Award terms (up to $500), eligibility and whether the program is accepting requests now.",
      "Who owns the Google Form and where submissions go.",
      "Parent first-year membership reimbursement offer: still current?",
    ],
  },
  {
    slug: "oratorical",
    name: "Oratorical Contest",
    summary:
      "High school students compete in The American Legion's constitutional speech contest, starting with the Post 237 local round.",
    audience: "Students at public or private high schools in Pleasanton, Dublin or Sunol.",
    status: "awaiting-dates",
    cycle: { label: "2026 local contest", eventDate: "2026-01-17" },
    owner: "Oratorical program lead",
    links: [
      {
        label: "National Oratorical Contest",
        url: "https://www.legion.org/get-involved/youth-programs/oratorical-contest",
      },
    ],
    verify: ["Next local contest date, entry deadline and entry contact email."],
  },
  {
    slug: "boys-girls-state",
    name: "Boys & Girls State",
    summary:
      "A week-long summer program in government and leadership at Sacramento State for high school juniors.",
    audience: "High school juniors at any Pleasanton, Dublin or Sunol high school.",
    status: "awaiting-dates",
    nextStep: { label: "Ask your school counselor for a nomination", url: "/programs/boys-girls-state" },
    owner: "Boys & Girls State program lead",
    links: [{ label: "California Boys & Girls State", url: "https://californiaboysandgirlsstate.org/" }],
    verify: ["Current cycle dates, nomination deadline and participating schools."],
  },
];
