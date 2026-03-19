import { Status } from "@/lib/types";
import { STATUS_CONFIG } from "@/lib/constants";
import { Circle, CircleDot, CheckCircle2, XCircle } from "lucide-react";

// Lucide doesn't have a perfect "CircleHalf" out of the box that matches Linear,
// so we use a custom SVG for in-progress or compose one.
const InProgressIcon = ({ className, color }: { className?: string, color: string }) => (
  <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="7" cy="7" r="6" stroke={color} strokeWidth="1.5"/>
    <path d="M7 1V13C10.3137 13 13 10.3137 13 7C13 3.68629 10.3137 1 7 1Z" fill={color}/>
  </svg>
);

export const StatusIcon = ({ status, className = "w-[14px] h-[14px]" }: { status: Status; className?: string }) => {
  const config = STATUS_CONFIG[status];
  const color = config.color;

  switch (status) {
    case "backlog":
      return <Circle className={className} strokeWidth={2} color={color} aria-hidden="true" />;
    case "todo":
      return <Circle className={className} strokeWidth={2} color={color} aria-hidden="true" />;
    case "in-progress":
      return <InProgressIcon className={className} color={color} />;
    case "done":
      return <CheckCircle2 className={className} strokeWidth={2} color={color} aria-hidden="true" />;
    case "cancelled":
      return <XCircle className={className} strokeWidth={2} color={color} aria-hidden="true" />;
    default:
      return <Circle className={className} strokeWidth={2} color={color} aria-hidden="true" />;
  }
};
