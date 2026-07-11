import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

export function StatsCard({
  label,
  value,
  icon: Icon,
  hint,
  iconClassName,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  hint?: string;
  iconClassName?: string;
}) {
  return (
    <Card className="py-0 transition-colors hover:border-primary/30">
      <CardContent className="flex items-center gap-3 p-4 px-4 sm:gap-4 sm:p-5 sm:px-5">
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:size-11",
            iconClassName
          )}
        >
          <Icon className="size-5" />
        </div>
        <div className="min-w-0">
          <p className="text-xs leading-tight text-muted-foreground sm:text-sm">{label}</p>
          <p className="text-xl font-bold tracking-tight tabular-nums sm:text-2xl">
            {value}
          </p>
          {hint && <p className="truncate text-xs text-muted-foreground">{hint}</p>}
        </div>
      </CardContent>
    </Card>
  );
}
