// Event schedule: the single source for the homepage, Visit and Events pages.
// Interim source until Supabase (#16).
//
// To cancel or move ONE occurrence of a recurring event, add an exception keyed by the date
// it would normally fall on, for example:
//   exceptions: [
//     { date: "2026-12-26", status: "cancelled", note: "No coffee the day after Christmas." },
//     { date: "2027-01-13", status: "rescheduled", to: { date: "2027-01-20" }, note: "Moved one week." },
//   ]
import type { z } from "zod";
import type { EventSeries } from "@/lib/content/schema";

const hall = {
  name: "Veterans Memorial Building",
  address: "301 Main Street, Pleasanton, CA 94566",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=301+Main+St+Pleasanton+CA+94566",
};

export const events: z.input<typeof EventSeries>[] = [
  {
    slug: "saturday-coffee",
    image: "saturday-coffee",
    imageAlt: "A cup of coffee on a wooden table in warm morning light.",
    title: "Saturday Coffee",
    summary: "Coffee, doughnuts and camaraderie every Saturday morning. All veterans are welcome.",
    description:
      "Join fellow veterans and friends in the veterans social room for coffee and conversation. No membership needed. All veterans are welcome.",
    kind: "gathering",
    audience: "public",
    schedule: { type: "weekly", weekday: "saturday", from: "2026-01-03", start: "07:00", end: "09:00" },
    location: { ...hall, name: "Veterans social room, Veterans Memorial Building", access: "Enter from Bernal Avenue." },
    verify: [
      "End time: the homepage says about 9 a.m.; the new member guide says about 8:45 a.m.",
      "Entrance street name (current site says 'Bernal St.').",
    ],
  },
  {
    slug: "executive-committee",
    image: "feature-officers",
    imageAlt: "A lectern with a gavel and a U.S. flag in a formal meeting room.",
    title: "Post Executive Committee Meeting",
    summary: "Monthly meeting of the Post's executive committee.",
    kind: "meeting",
    audience: "members",
    schedule: { type: "monthly", nth: 1, weekday: "wednesday", from: "2026-01-01", start: "19:00" },
    location: { ...hall, name: "Social room, Veterans Memorial Building" },
    verify: ["Who may attend the executive committee meeting, and its end time."],
  },
  {
    slug: "general-meeting",
    image: "feature-general-meeting",
    imageAlt: "Members seated in a meeting hall facing a lectern and a U.S. flag.",
    title: "Post General Meeting",
    summary: "Monthly business meeting where members vote on Post matters. Social hour before.",
    description:
      "The monthly general meeting is an in-person business meeting for members. Invited guest speakers leave the meeting room after speaking. Social hour is held in the social room before and after.",
    kind: "meeting",
    audience: "members",
    schedule: { type: "monthly", nth: 2, weekday: "wednesday", from: "2026-01-01", start: "19:00" },
    location: { ...hall, name: "Formal meeting room, Veterans Memorial Building" },
    verify: [
      "Meeting rules: the new member guide says the meeting is closed to the public; the homepage does not say so.",
      "Social hour start time and meeting end time.",
    ],
  },
  {
    slug: "amateur-radio-meetup",
    image: "program-amateur-radio",
    imageAlt: "A veteran at a home amateur radio station with a transceiver, desk microphone and logbook.",
    title: "Amateur Radio Club Meetup (W6TAL)",
    summary: "Weekly in-person meetup of the Post 237 Amateur Radio Club. All amateur radio operators are welcome to come and learn.",
    kind: "program",
    audience: "public",
    program: "amateur-radio",
    schedule: { type: "weekly", weekday: "monday", from: "2026-01-05", start: "18:00" },
    location: {
      ...hall,
      name: "Social room, Veterans Memorial Building",
      access: "Enter the southeast room from Bernal Avenue.",
    },
    contact: { name: "Bob Gast (NX6RG)", role: "Club President and Trustee" },
    verify: ["Meetup end time, and that the club is still meeting weekly."],
  },
  {
    slug: "veterans-net",
    image: "feature-veterans-net",
    imageAlt: "A veteran holding a hand microphone beside an amateur radio transceiver.",
    title: "Weekly Veterans Net",
    summary: "On-air net hosted by the Post 237 Amateur Radio Club on the W6CX repeater (Mount Diablo).",
    description:
      "Tune to the W6CX repeater on Mount Diablo: downlink 147.060 MHz, offset +0.600 MHz, uplink and downlink tone 100.0 Hz.",
    kind: "program",
    audience: "public",
    program: "amateur-radio",
    schedule: { type: "weekly", weekday: "wednesday", from: "2026-01-07", start: "18:00" },
    location: { name: "On the air: W6CX repeater, 147.060 MHz (+0.600, tone 100.0)", remote: true },
    verify: ["Net time and repeater settings (club review)."],
  },
  {
    slug: "beer-brats-bingo-2026",
    image: "feature-fundraiser",
    imageAlt: "A community fundraiser evening with long tables, string lights, sausages and beer.",
    title: "Beer, Brats & Bingo",
    summary: "Community fundraiser night. Doors opened at 5 p.m.",
    kind: "fundraiser",
    audience: "public",
    schedule: { type: "once", date: "2026-09-19", start: "17:00" },
    location: hall,
    verify: ["Add a recap and photos for the archive, or remove."],
  },
  {
    slug: "veterans-day-parade-2026",
    image: "feature-parade",
    imageAlt: "People with small U.S. flags lining Main Street for a parade.",
    title: "Tri-Valley Veterans Day Parade",
    summary: "Post 237 joined the Tri-Valley Veterans Day Parade on Main Street.",
    kind: "community",
    audience: "public",
    schedule: { type: "once", date: "2026-11-09" },
    location: { name: "Main Street, downtown Pleasanton" },
    verify: [
      "Date: the current calendar says 'Sunday, November 9th, 2026', but November 9, 2026 is a Monday.",
      "Add a recap and photos for the archive.",
    ],
  },
  {
    slug: "oratorical-contest-2026",
    image: "program-oratorical",
    imageAlt: "A high school student giving a speech at a wooden podium.",
    title: "Post 237 Oratorical Contest",
    summary: "Local round of The American Legion's high school Oratorical Contest.",
    kind: "program",
    audience: "public",
    program: "oratorical",
    schedule: { type: "once", date: "2026-01-17" },
    location: { name: "Pleasanton" },
    verify: ["Contest venue and results for the archive."],
  },
];
