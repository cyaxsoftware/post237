// Program records: the single source for status, deadlines and application links wherever a
// program appears. Interim source until Supabase (#16).
//
// Program owners set `status`: open | closed | awaiting-dates | ongoing.
// An open program whose cycle.deadline has passed automatically shows as closed.
// Meetups and contest days are event records with `program: "<slug>"`; they appear on the program page.
import type { z } from "zod";
import type { Program } from "@/lib/content/schema";

export const programs: z.input<typeof Program>[] = [
  {
    slug: "boys-girls-state",
    imageAlt: "High school students in a mock legislative session, one standing to speak.",
    name: "Boys & Girls State",
    summary:
      "A week-long summer program in government and leadership at Sacramento State for high school juniors.",
    audience: "High school juniors at any Pleasanton, Dublin or Sunol high school.",
    status: "awaiting-dates",
    owner: "Boys & Girls State program lead",
    sections: [
      {
        heading: "About the program",
        body: [
          "Students spend a week on the Sacramento State campus, living in a dormitory and running a mock state government: campaigning, holding elections and passing laws.",
          "It takes place the summer before senior year. Places are limited, so not everyone who applies is selected.",
        ],
      },
      {
        heading: "How to be nominated",
        body: [
          "Students at any Pleasanton, Dublin or Sunol high school should ask their school counselor for a recommendation.",
        ],
      },
    ],
    links: [{ label: "California Boys & Girls State", url: "https://californiaboysandgirlsstate.org/" }],
    verify: ["Current cycle dates, nomination deadline and participating schools."],
  },
  {
    slug: "oratorical",
    imageAlt: "A high school student giving a speech at a wooden podium.",
    name: "Oratorical Contest",
    summary:
      "High school students compete in The American Legion's constitutional speech contest, starting with the Post 237 local round.",
    audience: "Students at public or private high schools in Pleasanton, Dublin or Sunol.",
    status: "awaiting-dates",
    cycle: { label: "2026 local contest", eventDate: "2026-01-17" },
    owner: "Oratorical program lead",
    sections: [
      {
        heading: "About the contest",
        body: [
          "Students write and deliver a speech on the U.S. Constitution. Winners advance from the Post round through district and state contests to the national finals, where scholarships are awarded.",
        ],
      },
      {
        heading: "Who can enter",
        body: ["Students at any public or private high school in Pleasanton, Dublin or Sunol."],
      },
      {
        heading: "How to enter",
        body: [
          "Email the Post to say you are interested, and an officer will reply with the details for the next local contest.",
        ],
      },
    ],
    links: [
      {
        label: "National Oratorical Contest",
        url: "https://www.legion.org/get-involved/youth-programs/oratorical-contest",
      },
    ],
    verify: ["Next local contest date, entry deadline and entry contact."],
  },
  {
    slug: "amateur-radio",
    imageAlt: "A veteran at a home amateur radio station with a transceiver, desk microphone and logbook.",
    name: "Amateur Radio Club (W6TAL)",
    summary:
      "The Post 237 Amateur Radio Club meets weekly at the hall and runs a weekly on-air Veterans Net on the W6CX repeater.",
    audience:
      "Members of The American Legion, American Legion Auxiliary or Sons of The American Legion. All amateur radio operators are welcome to come and learn.",
    status: "ongoing",
    nextStep: { label: "Come to a Monday meetup", url: "/events/amateur-radio-meetup" },
    owner: "Club President and Trustee",
    contact: { name: "Bob Gast (NX6RG)", role: "Club President and Trustee" },
    sections: [
      {
        heading: "Who can take part",
        body: [
          "Regular club membership is open to members in good standing of The American Legion, the American Legion Auxiliary or the Sons of The American Legion, from any post.",
          "Guests are welcome. Any licensed amateur radio operator, or anyone curious about the hobby, can come to a meetup to learn.",
        ],
      },
      {
        heading: "Weekly meetup",
        body: [
          "The club meets Monday evenings at 6 p.m. in the social room of the Veterans Memorial Building. Enter the southeast room from Bernal Avenue.",
        ],
      },
      {
        heading: "Weekly Veterans Net",
        body: [
          "Check in on Wednesdays at 6 p.m. on the W6CX repeater on Mount Diablo.",
          "Downlink 147.060 MHz, offset +0.600 MHz, uplink and downlink tone 100.0 Hz.",
        ],
      },
    ],
    verify: ["Club review of meetup, net and repeater details, and whether to publish a club email."],
  },
  {
    slug: "scholarship",
    imageAlt: "A high school student and a parent working on a college application on a laptop at the kitchen table.",
    name: "Scholarship",
    summary:
      "Up to $500 toward college application fees and SAT or ACT costs for children of veterans who are applying to college.",
    audience: "Children of U.S. military veterans from Pleasanton, Dublin or San Ramon who are applying to college.",
    status: "open",
    cycle: { label: "Request in the same calendar year as the expense" },
    nextStep: { label: "Apply for the scholarship", url: "https://forms.gle/AuK29HrfVSaXwGrbA" },
    owner: "Scholarship program lead",
    sections: [
      {
        heading: "What it covers",
        body: [
          "Each scholarship provides up to $500 to help pay for college application fees and the SAT or ACT.",
        ],
      },
      {
        heading: "Who qualifies",
        body: [
          "Students who are children of U.S. military veterans, live in Pleasanton, Dublin or San Ramon, and are currently applying to college.",
        ],
      },
      {
        heading: "When to apply",
        body: [
          "Request the scholarship in the same calendar year that you paid the application or testing costs.",
        ],
      },
      {
        heading: "For parents",
        body: [
          "Post 237 will reimburse the first year's Legion membership dues for a parent who is a veteran or serving member (active, Guard or Reserve, separated or retired) and is not yet a Legion member.",
        ],
      },
    ],
    verify: [
      "Award terms (up to $500), eligibility and whether the program is accepting requests now.",
      "Who owns the Google Form and where submissions go.",
      "Parent first-year membership reimbursement offer: still current, and how it works with joining online.",
    ],
  },
];
