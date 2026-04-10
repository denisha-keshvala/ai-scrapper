import { LeadScore } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ScoreBadgeProps {
  score: LeadScore;
  size?: "sm" | "md" | "lg";
}

const scoreStyles: Record<LeadScore, string> = {
  High: "bg-score-high/15 text-score-high border-score-high/30",
  Medium: "bg-score-medium/15 text-score-medium border-score-medium/30",
  Low: "bg-score-low/15 text-score-low border-score-low/30",
};

const sizeStyles = {
  sm: "text-[10px] px-1.5 py-0.5",
  md: "text-xs px-2 py-0.5",
  lg: "text-sm px-3 py-1",
};

export function ScoreBadge({ score, size = "md" }: ScoreBadgeProps) {
  return (
    <span className={cn("inline-flex items-center rounded-full border font-semibold", scoreStyles[score], sizeStyles[size])}>
      {score}
    </span>
  );
}
