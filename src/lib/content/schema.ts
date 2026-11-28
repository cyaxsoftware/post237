import { z } from "zod";

/**
 * Content schemas. Every record passes through these on load, whatever its source
 * (repo files today, Supabase later), so pages can rely on the shapes.
 *
 * Dates are local calendar dates in Pleasanton (America/Los_Angeles) as YYYY-MM-DD.
 * Times are local 24-hour HH:mm. Weekdays are never stored; they are derived from dates.
 */

export const LocalDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "must be a date like 2026-12-05")
  .refine((s) => {
    const d = new Date(`${s}T00:00:00Z`);
    return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(s);
  }, "is not a real calendar date");

export const LocalTime = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "must be a 24-hour time like 19:00");

const Url = z.url();

/** Notes for Post reviewers about facts that still need confirmation (tracked in issue #15). */
const Verify = z.array(z.string().min(1)).default([]);

export const Weekday = z.enum(["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]);
export type Weekday = z.infer<typeof Weekday>;

export const Location = z.object({
  name: z.string().min(1),
  address: z.string().optional(),
  /** How to get in, e.g. "Enter from Bernal Avenue." */
  access: z.string().optional(),
  mapUrl: Url.optional(),
  /** Set for gatherings held on the air or online rather than in person. */
  remote: z.boolean().default(false),
});

const TimeRange = {
  start: LocalTime.optional(),
  end: LocalTime.optional(),
};

const Once = z.object({ type: z.literal("once"), date: LocalDate, ...TimeRange });
const Weekly = z.object({
  type: z.literal("weekly"),
  weekday: Weekday,
  from: LocalDate,
  until: LocalDate.optional(),
  ...TimeRange,
});
const Monthly = z.object({
  type: z.literal("monthly"),
  /** 1-4 for first..fourth, -1 for last. */
  nth: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(-1)]),
  weekday: Weekday,
  from: LocalDate,
  until: LocalDate.optional(),
  ...TimeRange,
});
export const Schedule = z.discriminatedUnion("type", [Once, Weekly, Monthly]);
export type Schedule = z.infer<typeof Schedule>;

/** A change to one occurrence of a series, keyed by the date it would normally fall on. */
export const OccurrenceException = z.discriminatedUnion("status", [
  z.object({ date: LocalDate, status: z.literal("cancelled"), note: z.string().optional() }),
  z.object({
    date: LocalDate,
    status: z.literal("rescheduled"),
    to: z.object({ date: LocalDate.optional(), ...TimeRange }),
    note: z.string().optional(),
  }),
]);

export const Audience = z.enum(["public", "members"]);
export type Audience = z.infer<typeof Audience>;

export const EventKind = z.enum(["gathering", "meeting", "program", "community", "fundraiser"]);

export const Contact = z.object({
  name: z.string().optional(),
  role: z.string().optional(),
  email: z.email().optional(),
  phone: z.string().optional(),
});

export const EventSeries = z
  .object({
    slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "must be lowercase words joined by hyphens"),
    title: z.string().min(1),
    summary: z.string().min(1),
    description: z.string().optional(),
    kind: EventKind,
    audience: Audience,
    /** Whole-series state. Use exceptions to change a single occurrence. */
    status: z.enum(["scheduled", "cancelled"]).default("scheduled"),
    schedule: Schedule,
    exceptions: z.array(OccurrenceException).default([]),
    location: Location,
    contact: Contact.optional(),
    registrationUrl: Url.optional(),
    /** Program this event belongs to, if any. */
    program: z.string().optional(),
    /** Show on the past-events archive once over. One-time events are archived by default. */
    archive: z.boolean().optional(),
    recap: z.string().optional(),
    /** Name of a generated image (see scripts/build-images.mjs), e.g. "saturday-coffee". */
    image: z.string().optional(),
    /** Alt text for the image; empty string if decorative. */
    imageAlt: z.string().default(""),
    links: z.array(z.object({ label: z.string(), url: Url })).default([]),
    verify: Verify,
  })
  .superRefine((e, ctx) => {
    const { start, end } = e.schedule;
    const valid = (t?: string) => !!t && LocalTime.safeParse(t).success;
    if (valid(start) && valid(end) && end! <= start!) {
      ctx.addIssue({ code: "custom", path: ["schedule", "end"], message: "must be after the start time" });
    }
    if (e.schedule.type === "once" && e.exceptions.length > 0) {
      ctx.addIssue({
        code: "custom",
        path: ["exceptions"],
        message: "a one-time event has no occurrences to except; change its schedule or status instead",
      });
    }
  });
export type EventSeries = z.infer<typeof EventSeries>;

export const ProgramStatus = z.enum(["open", "closed", "awaiting-dates", "ongoing"]);
export type ProgramStatus = z.infer<typeof ProgramStatus>;

export const Program = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  name: z.string().min(1),
  summary: z.string().min(1),
  /** Who the program serves, in a sentence. */
  audience: z.string().min(1),
  /** Status as set by the program owner. Effective status also accounts for past deadlines. */
  status: ProgramStatus,
  cycle: z
    .object({
      label: z.string().optional(),
      opens: LocalDate.optional(),
      deadline: LocalDate.optional(),
      eventDate: LocalDate.optional(),
    })
    .optional(),
  nextStep: z.object({ label: z.string(), url: z.string() }).optional(),
  owner: z.string().min(1),
  contact: Contact.optional(),
  /** Alt text for the program image (assets/program-<slug>.png). Empty string if decorative. */
  imageAlt: z.string().default(""),
  /** Page body: headed sections of plain paragraphs. */
  sections: z.array(z.object({ heading: z.string(), body: z.array(z.string().min(1)).min(1) })).default([]),
  links: z.array(z.object({ label: z.string(), url: Url })).default([]),
  verify: Verify,
});
export type Program = z.infer<typeof Program>;

export const Officer = z.object({
  role: z.string().min(1),
  name: z.string().min(1),
  term: z.object({ start: LocalDate.optional(), end: LocalDate.optional() }).optional(),
});

export const Officers = z.object({
  /** Date the roster was last confirmed or reviewed; shown when no term is known. */
  reviewedOn: LocalDate,
  current: z.array(Officer).min(1),
  pastCommanders: z.array(z.string()).default([]),
  pastCommandersComplete: z.boolean().default(false),
  verify: Verify,
});
export type Officers = z.infer<typeof Officers>;

export const Site = z.object({
  name: z.string(),
  shortName: z.string(),
  city: z.string(),
  building: z.string(),
  address: z.object({ street: z.string(), city: z.string(), state: z.string(), zip: z.string() }),
  mailingAddress: z.object({ line1: z.string(), city: z.string(), state: z.string(), zip: z.string() }),
  phone: z.string(),
  /** Null until the Post confirms the monitored mailbox. */
  email: z.email().nullable(),
  mapUrl: Url,
  entrance: z.string(),
  cityRentalUrl: Url,
  social: z.array(z.object({ network: z.string(), url: Url, handle: z.string() })),
  verify: Verify,
});
export type Site = z.infer<typeof Site>;

export const Membership = z.object({
  /** National's online join page, where new members pay dues and attest eligibility. */
  joinUrl: Url,
  /** Who handles transfers and answers membership questions. */
  contactRole: z.string(),
  /** Transfer requests are emailed to the Post with these details. */
  transfer: z.object({
    subject: z.string(),
    fields: z.array(z.string()).min(1),
  }),
  eligibility: z.object({
    summary: z.string(),
    periods: z.array(z.object({ from: z.string(), to: z.string() })),
    branches: z.array(z.string()),
  }),
  links: z.array(z.object({ label: z.string(), url: Url })).default([]),
  verify: Verify,
});
export type Membership = z.infer<typeof Membership>;

const Resource = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  phone: z.string().optional(),
  /** Free-form dialing instruction shown instead of a plain number, e.g. "Dial 988, then press 1". */
  phoneLabel: z.string().optional(),
  sms: z.string().optional(),
  url: Url.optional(),
  urlLabel: z.string().optional(),
});
export type Resource = z.infer<typeof Resource>;

export const Services = z.object({
  crisis: z.array(Resource).min(1),
  claims: z.array(Resource).min(1),
  community: z.array(Resource).default([]),
  postRole: z.string().min(1),
  honorGuard: z.object({
    familyFirstStep: z.string(),
    branches: z.array(z.object({ branch: z.string(), phone: z.string() })),
    postSupport: z.string(),
    whatToPrepare: z.array(z.string()).min(1),
    burialFlag: z.object({ form: Resource, whereToTakeIt: z.array(z.string()).min(1) }),
    resources: z.array(Resource).default([]),
  }),
  flagRetirement: z.object({
    intro: z.string(),
    dropBoxes: z
      .array(z.object({ name: z.string(), location: z.string(), mapUrl: Url }))
      .min(1),
    howRetired: z.string(),
  }),
  verify: Verify,
});
export type Services = z.infer<typeof Services>;

const Section = z.object({ heading: z.string().min(1), body: z.array(z.string().min(1)).min(1) });

export const About = z.object({
  intro: z.string().min(1),
  pillars: z.array(z.object({ name: z.string(), text: z.string() })).length(4),
  history: z.array(Section).min(1),
  /** Key dates for the history timeline, oldest first. `when` is display text, e.g. "June 19, 1920". */
  timeline: z.array(z.object({ when: z.string(), what: z.string() })).default([]),
  memorial: z.object({
    intro: z.string(),
    dedicated: LocalDate,
    location: z.object({ name: z.string(), address: z.string(), mapUrl: Url }),
    visit: z.string(),
    sections: z.array(Section).default([]),
    /** Photo credit for the memorial images. */
    credit: z.object({ label: z.string(), url: Url }).optional(),
    gallery: z.object({ label: z.string(), url: Url }).optional(),
  }),
  verify: Verify,
});
export type About = z.infer<typeof About>;

export const Giving = z.object({
  /** False until the Finance Officer approves recipients and wording; the pages then show a pending notice. */
  approved: z.boolean(),
  intro: z.string().min(1),
  online: z.array(
    z.object({ name: z.string(), description: z.string(), url: Url, label: z.string(), handle: z.string().optional() }),
  ),
  mail: z.object({
    payableTo: z.string(),
    lines: z.array(z.string()).min(2),
  }),
  uses: z.array(z.string()).min(1),
  /** Shown only when the Post confirms the arrangement is active. */
  vehicle: z.object({
    enabled: z.boolean(),
    provider: z.string(),
    phone: z.string(),
    url: Url,
    instructions: z.string(),
  }),
  impact: z.object({
    intro: z.string(),
    partners: z
      .array(z.object({ name: z.string(), about: z.string(), postRole: z.string(), url: Url }))
      .min(1),
  }),
  verify: Verify,
});
export type Giving = z.infer<typeof Giving>;
