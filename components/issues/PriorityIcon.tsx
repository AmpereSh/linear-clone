import { Priority } from "@/lib/types";
import { PRIORITY_CONFIG } from "@/lib/constants";
import { AlertCircle, ArrowUp, ArrowRight, ArrowDown, MoreHorizontal } from "lucide-react";

export const PriorityIcon = ({ priority, className = "w-[14px] h-[14px]" }: { priority: Priority; className?: string }) => {
  const config = PRIORITY_CONFIG[priority];
  const color = config.color;

  switch (priority) {
    case "urgent":
      return <AlertCircle className={className} strokeWidth={2} color={color} />;
    case "high":
      return <ArrowUp className={className} strokeWidth={2} color={color} />;
    case "medium":
      return <ArrowRight className={className} strokeWidth={2} color={color} />;
    case "low":
      return <ArrowDown className={className} strokeWidth={2} color={color} />;
    case "none":
      return <MoreHorizontal className={className} strokeWidth={2} color={color} />;
    default:
      return <MoreHorizontal className={className} strokeWidth={2} color={color} />;
  }
};
