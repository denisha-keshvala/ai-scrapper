"use client";

import { useState, useCallback } from "react";
import { SearchForm } from "@/components/SearchForm";
import { ScrapingProgress } from "@/components/ScrapingProgress";
import { ResultsDashboard } from "@/components/ResultsDashboard";
import { generateMockLeads } from "@/lib/mockData";
import { enrichLead } from "@/lib/enrichment";
import { ScrapingState, SearchParams, Lead, EnrichedLead } from "@/lib/types";
import { Pickaxe } from "lucide-react";

const INITIAL_STATE: ScrapingState = {
  phase: "idle",
  progress: 0,
  total: 0,
  currentLead: "",
  discoveredLeads: [],
  enrichedLeads: [],
};

export default function IndexPage() {
  const [state, setState] = useState<ScrapingState>(INITIAL_STATE);

  const runPipeline = useCallback(async (params: SearchParams) => {
    const { query, location, count } = params;
    const leads = generateMockLeads(query, location, count);

    // Phase 1: Scraping simulation
    setState({ phase: "scraping", progress: 0, total: count, currentLead: "", discoveredLeads: [], enrichedLeads: [] });

    const discovered: Lead[] = [];
    for (let i = 0; i < leads.length; i++) {
      await new Promise((r) => setTimeout(r, 150 + Math.random() * 250));
      discovered.push(leads[i]);
      setState((s) => ({
        ...s,
        progress: i + 1,
        currentLead: leads[i].businessName,
        discoveredLeads: [...discovered],
      }));
    }

    // Phase 2: Enrichment
    setState((s) => ({ ...s, phase: "enriching", progress: 0 }));
    const enriched: EnrichedLead[] = [];
    for (let i = 0; i < leads.length; i++) {
      const el = await enrichLead(leads[i]);
      enriched.push(el);
      setState((s) => ({
        ...s,
        progress: i + 1,
        currentLead: leads[i].businessName,
      }));
    }

    // Phase 3: Scoring (brief)
    setState((s) => ({ ...s, phase: "scoring", progress: 0 }));
    for (let i = 0; i < enriched.length; i++) {
      await new Promise((r) => setTimeout(r, 50));
      setState((s) => ({ ...s, progress: i + 1, currentLead: enriched[i].businessName }));
    }

    // Complete
    setState((s) => ({ ...s, phase: "complete", enrichedLeads: enriched }));
  }, []);

  const handleNewSearch = () => setState(INITIAL_STATE);

  const isSearching = state.phase !== "idle" && state.phase !== "complete";

  return (
    <div className="min-h-screen bg-background gradient-mesh">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container flex items-center gap-3 h-14 px-4">
          <div className="p-1.5 rounded-lg bg-primary/10">
            <Pickaxe className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">ProspectMiner AI</h1>
            <p className="text-[10px] text-muted-foreground -mt-0.5 hidden sm:block">Intelligent Lead Scraper & Enrichment Engine</p>
          </div>
        </div>
      </header>

      <main className="container px-4 py-8 flex flex-col items-center">
        {/* Landing / Search */}
        {state.phase === "idle" && (
          <div className="flex flex-col items-center text-center space-y-8 mt-8 md:mt-16 animate-slide-up">
            <div className="space-y-3">
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
                Find & Enrich Leads
                <span className="block text-primary">In Seconds</span>
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto">
                Scrape business listings, enrich with AI-powered insights, score prospects, and export — all in one workflow.
              </p>
            </div>
            <SearchForm onSearch={runPipeline} isLoading={false} />
          </div>
        )}

        {/* Progress */}
        {isSearching && (
          <div className="flex flex-col items-center mt-12">
            <ScrapingProgress state={state} />
          </div>
        )}

        {/* Results */}
        {state.phase === "complete" && (
          <ResultsDashboard leads={state.enrichedLeads} onNewSearch={handleNewSearch} />
        )}
      </main>
    </div>
  );
}
