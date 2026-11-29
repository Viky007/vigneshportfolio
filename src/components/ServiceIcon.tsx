import {
  BarChart3,
  BrainCircuit,
  Globe,
  Terminal,
  Workflow,
  type LucideProps,
} from "lucide-react";
import { ServiceItem } from "@/types";

const ICON_MAP = {
  Globe,
  BrainCircuit,
  Workflow,
  Terminal,
  BarChart3,
} as const;

export function ServiceIcon({
  name,
  ...props
}: { name: ServiceItem["iconName"] } & LucideProps) {
  const Icon = ICON_MAP[name];
  return <Icon {...props} />;
}
