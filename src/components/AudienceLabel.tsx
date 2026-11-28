import type { Audience } from "@/lib/content/schema";
import styles from "./AudienceLabel.module.css";

export const AUDIENCE_LABEL: Record<Audience, string> = {
  public: "Open to the public",
  members: "Members",
};

export function AudienceLabel({ audience }: { audience: Audience }) {
  return (
    <span className={styles.label} data-audience={audience}>
      {AUDIENCE_LABEL[audience]}
    </span>
  );
}
