import { LabelType } from "@/lib/types";
import { LABEL_CONFIG } from "@/lib/constants";

export const LabelBadge = ({ labelId }: { labelId: string }) => {
  const config = LABEL_CONFIG[labelId as LabelType];
  return (
    <span 
      className="inline-flex items-center gap-1.5 px-2 h-5 rounded-[4px] text-[11px] font-medium border border-[var(--border)] bg-[var(--bg-surface-2)] text-[var(--text-secondary)] whitespace-nowrap"
    >
      <span 
        className="w-1.5 h-1.5 rounded-full" 
        style={{ backgroundColor: config?.color || "var(--text-tertiary)" }} 
      />
      {config?.label || labelId}
    </span>
  );
};
