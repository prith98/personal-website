import type { Metric } from "@/lib/case-studies";
import { StatStrip } from "@/components/ui/Stat";

export function MetricRow({ metrics }: { metrics: readonly Metric[] }) {
  return <StatStrip stats={metrics} size="sm" />;
}
