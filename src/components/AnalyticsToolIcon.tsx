import {
  BarChart2,
  BookOpen,
  Code2,
  Database,
  FileSpreadsheet,
  LineChart,
  PieChart,
  Server,
  Sigma,
  Table2,
  type LucideProps,
} from "lucide-react";

const TOOL_ICON_MAP = {
  python: Code2,
  pandas: Table2,
  numpy: Sigma,
  matplotlib: LineChart,
  seaborn: BarChart2,
  sql: Database,
  mysql: Server,
  excel: FileSpreadsheet,
  powerbi: PieChart,
  jupyter: BookOpen,
} as const;

export type AnalyticsToolIconKey = keyof typeof TOOL_ICON_MAP;

export function AnalyticsToolIcon({
  iconKey,
  ...props
}: { iconKey: AnalyticsToolIconKey } & LucideProps) {
  const Icon = TOOL_ICON_MAP[iconKey];
  return <Icon {...props} />;
}
