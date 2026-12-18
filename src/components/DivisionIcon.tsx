import { Dna, BrainCircuit, LayoutDashboard } from "lucide-react";
import type { DivisionKey } from "@/content/services";
import { HelixArt, NetworkArt, DashboardArt } from "./art";

export const divisionTheme: Record<DivisionKey, { Icon: typeof Dna; bar: string; soft: string; text: string }> = {
  bio: { Icon: Dna, bar: "bg-teal", soft: "bg-teal/10", text: "text-teal-ink" },
  ai: { Icon: BrainCircuit, bar: "bg-brand", soft: "bg-brand/10", text: "text-sky" },
  web: { Icon: LayoutDashboard, bar: "bg-navy", soft: "bg-navy/10", text: "text-ink" },
};

export function DivisionArt({ k, className }: { k: DivisionKey; className?: string }) {
  if (k === "bio") return <HelixArt className={className} />;
  if (k === "ai") return <NetworkArt className={className} />;
  return <DashboardArt className={className} />;
}
