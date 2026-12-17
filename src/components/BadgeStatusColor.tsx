import { Badge } from "@/components/ui/badge";
import { getStatusColor } from "@/lib/utils";
import type { OrderStatus } from "@/types";

interface StatusBadgeProps {
  status: OrderStatus;
}

export function BadgeStatusColor({ status }: StatusBadgeProps) {
  const colorClass = getStatusColor(status);

  return (
    <Badge
      className={`${colorClass} shrink-0 rounded-md px-2 py-1 text-[10px] font-black tracking-wide uppercase shadow-[2px_2px_0_0_var(--border)]`}
    >
      {status?.replace("_", " ")}
    </Badge>
  );
}
