import type { ProgramView } from "@/lib/content";
import { PROGRAM_STATUS_LABEL } from "@/lib/content/programs";
import { formatDateLong } from "@/lib/format";
import styles from "./ProgramStatus.module.css";

/** Program status label plus any cycle dates still ahead. Past dates never show. */
export function ProgramStatus({ program }: { program: ProgramView }) {
  const { upcoming } = program;
  return (
    <div className={styles.wrap}>
      <span className={styles.badge} data-status={program.effectiveStatus}>
        {PROGRAM_STATUS_LABEL[program.effectiveStatus]}
      </span>
      {upcoming.opens && <span className={styles.date}>Opens {formatDateLong(upcoming.opens)}</span>}
      {upcoming.deadline && <span className={styles.date}>Deadline {formatDateLong(upcoming.deadline)}</span>}
      {upcoming.eventDate && (
        <span className={styles.date}>
          {program.cycle?.label ?? "Event"}: {formatDateLong(upcoming.eventDate)}
        </span>
      )}
    </div>
  );
}
