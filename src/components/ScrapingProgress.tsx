import { Progress } from "@/components/ui/progress";
import { ScrapingState } from "@/lib/types";
import { Loader2, CheckCircle2, Search, Sparkles, BarChart3 } from "lucide-react";

interface ScrapingProgressProps {
  state: ScrapingState;
}

const phaseConfig = {
  scraping: { icon: Search, label: "Discovering leads", color: "text-primary" },
  enriching: { icon: Sparkles, label: "AI enrichment", color: "text-accent" },
  scoring: { icon: BarChart3, label: "Scoring leads", color: "text-score-medium" },
  complete: { icon: CheckCircle2, label: "Complete", color: "text-accent" },
  idle: { icon: Loader2, label: "Initializing", color: "text-muted-foreground" },
};

export function ScrapingProgress({ state }: ScrapingProgressProps) {
  const { phase, progress, total, currentLead, discoveredLeads } = state;
  const config = phaseConfig[phase];
  const Icon = config.icon;
  const pct = total > 0 ? Math.round((progress / total) * 100) : 0;

  return (
    <div className="w-full max-w-2xl space-y-6 animate-slide-up">
      {/* Phase indicator */}
      <div className="flex items-center gap-3">
        <Icon className={`h-6 w-6 ${config.color} ${phase !== "complete" ? "animate-pulse-glow" : ""}`} />
        <div>
          <p className={`font-semibold text-lg ${config.color}`}>{config.label}</p>
          <p className="text-sm text-muted-foreground">
            {phase === "scraping" && `Discovering ${progress}/${total} leads...`}
            {phase === "enriching" && `Enriching ${progress}/${total} leads with AI...`}
            {phase === "scoring" && `Scoring ${progress}/${total} leads...`}
            {phase === "complete" && `All ${total} leads processed`}
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="space-y-2">
        <Progress value={pct} className="h-2" />
        <div className="flex justify-between text-xs text-muted-foreground font-mono">
          <span>{pct}%</span>
          <span>{progress}/{total}</span>
        </div>
      </div>

      {/* Live feed */}
      {discoveredLeads.length > 0 && (
        <div className="bg-secondary/50 rounded-lg border border-border p-4 max-h-48 overflow-y-auto">
          <p className="text-xs text-muted-foreground mb-2 font-mono uppercase tracking-wider">Live Feed</p>
          <div className="space-y-1">
            {discoveredLeads.slice(-8).map((lead, i) => (
              <div
                key={lead.id}
                className="flex items-center gap-2 text-sm animate-slide-up"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                <span className="text-foreground font-medium truncate">{lead.businessName}</span>
                <span className="text-muted-foreground text-xs truncate">{lead.address}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {currentLead && phase !== "complete" && (
        <p className="text-xs text-muted-foreground font-mono truncate">
          Processing: {currentLead}
        </p>
      )}
    </div>
  );
}
