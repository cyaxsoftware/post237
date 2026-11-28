import { localNow } from "./dates";
import type { Program, ProgramStatus } from "./schema";

export type ProgramView = Program & {
  /** Status visitors see: an open program whose deadline has passed reads as closed. */
  effectiveStatus: ProgramStatus;
  /** Cycle dates still ahead. Past dates are dropped so they can never read as upcoming. */
  upcoming: { opens?: string; deadline?: string; eventDate?: string };
};

export const PROGRAM_STATUS_LABEL: Record<ProgramStatus, string> = {
  open: "Accepting applications",
  closed: "Applications closed",
  "awaiting-dates": "Awaiting next cycle dates",
  ongoing: "Year-round",
};

export function programView(program: Program, now: Date): ProgramView {
  const today = localNow(now).date;
  const ahead = (d?: string) => (d && d >= today ? d : undefined);
  const cycle = program.cycle ?? {};
  const deadlinePassed = !!cycle.deadline && cycle.deadline < today;

  return {
    ...program,
    effectiveStatus: program.status === "open" && deadlinePassed ? "closed" : program.status,
    upcoming: {
      opens: ahead(cycle.opens),
      deadline: ahead(cycle.deadline),
      eventDate: ahead(cycle.eventDate),
    },
  };
}
