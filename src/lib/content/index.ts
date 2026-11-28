/**
 * The only way pages read Post content. Today it validates the files in /content;
 * when Supabase arrives (#16) only this module's loading changes, and every function
 * keeps its signature. Functions are async for that reason.
 */
import { z } from "zod";
import { about as aboutData } from "@content/about";
import { events as eventData } from "@content/events";
import { giving as givingData } from "@content/giving";
import { membership as membershipData } from "@content/membership";
import { officers as officerData } from "@content/officers";
import { programs as programData } from "@content/programs";
import { services as servicesData } from "@content/services";
import { site as siteData } from "@content/site";
import { pastEvents, upcomingOccurrences, type Occurrence, type UpcomingOptions } from "./events";
import { programView, type ProgramView } from "./programs";
import { About, EventSeries, Giving, Membership, Officers, Program, Services, Site } from "./schema";

export class ContentError extends Error {
  constructor(source: string, issues: string[]) {
    super(`Invalid content in ${source}:\n${issues.map((i) => `  - ${i}`).join("\n")}`);
    this.name = "ContentError";
  }
}

function describe(error: z.ZodError, label: (path: PropertyKey[]) => string): string[] {
  return error.issues.map((i) => `${label(i.path)}: ${i.message}`);
}

/** Validates raw content and returns it, or throws a ContentError naming each problem. */
export function parseContent(raw: {
  events: unknown[];
  programs: unknown[];
  officers: unknown;
  site: unknown;
  membership: unknown;
  services: unknown;
  about: unknown;
  giving: unknown;
}) {
  const problems: { source: string; issues: string[] }[] = [];
  const at = (path: PropertyKey[]) => path.map(String).join(".") || "(record)";

  const parseList = <T extends z.ZodType>(schema: T, list: unknown[], source: string, key: string) =>
    list.flatMap((item, index) => {
      const r = schema.safeParse(item);
      if (r.success) return [r.data as z.output<T>];
      const name = (item as Record<string, unknown>)?.[key] ?? `#${index + 1}`;
      problems.push({ source, issues: describe(r.error, (p) => `${name} → ${at(p)}`) });
      return [];
    });

  const events = parseList(EventSeries, raw.events, "content/events.ts", "slug");
  const programs = parseList(Program, raw.programs, "content/programs.ts", "slug");
  const officers = Officers.safeParse(raw.officers);
  if (!officers.success) problems.push({ source: "content/officers.ts", issues: describe(officers.error, at) });
  const site = Site.safeParse(raw.site);
  if (!site.success) problems.push({ source: "content/site.ts", issues: describe(site.error, at) });
  const membership = Membership.safeParse(raw.membership);
  if (!membership.success)
    problems.push({ source: "content/membership.ts", issues: describe(membership.error, at) });
  const services = Services.safeParse(raw.services);
  if (!services.success) problems.push({ source: "content/services.ts", issues: describe(services.error, at) });
  const about = About.safeParse(raw.about);
  if (!about.success) problems.push({ source: "content/about.ts", issues: describe(about.error, at) });
  const giving = Giving.safeParse(raw.giving);
  if (!giving.success) problems.push({ source: "content/giving.ts", issues: describe(giving.error, at) });

  const duplicates = (slugs: string[]) => slugs.filter((s, i) => slugs.indexOf(s) !== i);
  for (const s of duplicates(events.map((e) => e.slug)))
    problems.push({ source: "content/events.ts", issues: [`slug "${s}" is used more than once`] });
  for (const s of duplicates(programs.map((p) => p.slug)))
    problems.push({ source: "content/programs.ts", issues: [`slug "${s}" is used more than once`] });
  const programSlugs = new Set(programs.map((p) => p.slug));
  for (const e of events)
    if (e.program && !programSlugs.has(e.program))
      problems.push({ source: "content/events.ts", issues: [`${e.slug} → program: no program "${e.program}"`] });

  if (problems.length) {
    throw new ContentError(
      problems.map((p) => p.source).filter((s, i, a) => a.indexOf(s) === i).join(", "),
      problems.flatMap((p) => p.issues.map((i) => `${p.source}: ${i}`)),
    );
  }
  return { events, programs, officers: officers.data!, site: site.data!, membership: membership.data!,
    services: services.data!,
    about: about.data!,
    giving: giving.data!,
  };
}

let cache: ReturnType<typeof parseContent> | undefined;
const content = () =>
  (cache ??= parseContent({
    events: eventData,
    programs: programData,
    officers: officerData,
    site: siteData,
    membership: membershipData,
    services: servicesData,
    about: aboutData,
    giving: givingData,
  }));

export type { Occurrence, ProgramView };
export type { About, EventSeries, Giving, Membership, Officers, Program, Resource, Services, Site } from "./schema";

export async function getSite(): Promise<Site> {
  return content().site;
}

export async function getEventSeries(): Promise<EventSeries[]> {
  return content().events;
}

export async function getEvent(slug: string): Promise<EventSeries | undefined> {
  return content().events.find((e) => e.slug === slug);
}

/** Upcoming occurrences, soonest first. `now` defaults to the current time. */
export async function getUpcomingOccurrences(opts: Partial<UpcomingOptions> = {}): Promise<Occurrence[]> {
  return upcomingOccurrences(content().events, { ...opts, now: opts.now ?? new Date() });
}

export async function getPastEvents(now: Date = new Date()) {
  return pastEvents(content().events, now);
}

export async function getPrograms(now: Date = new Date()): Promise<ProgramView[]> {
  return content().programs.map((p) => programView(p, now));
}

export async function getProgram(slug: string, now: Date = new Date()): Promise<ProgramView | undefined> {
  const p = content().programs.find((x) => x.slug === slug);
  return p && programView(p, now);
}

export async function getMembership(): Promise<Membership> {
  return content().membership;
}

export async function getServices(): Promise<Services> {
  return content().services;
}

export async function getAbout(): Promise<About> {
  return content().about;
}

export async function getGiving(): Promise<Giving> {
  return content().giving;
}

export async function getOfficers(): Promise<Officers> {
  return content().officers;
}

/** Every fact awaiting Post confirmation, grouped by record, for launch checks and issue #15. */
export async function getVerificationItems(): Promise<{ record: string; items: string[] }[]> {
  const c = content();
  return [
    { record: "Site and contact details", items: c.site.verify },
    { record: "Membership", items: c.membership.verify },
    { record: "Officers", items: c.officers.verify },
    { record: "Get Help and services", items: c.services.verify },
    { record: "About, history and memorial", items: c.about.verify },
    { record: "Donate and Community Impact", items: c.giving.verify },
    ...c.events.map((e) => ({ record: `Event: ${e.title}`, items: e.verify })),
    ...c.programs.map((p) => ({ record: `Program: ${p.name}`, items: p.verify })),
  ].filter((r) => r.items.length > 0);
}
