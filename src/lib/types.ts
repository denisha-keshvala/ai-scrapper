export type LeadScore = "High" | "Medium" | "Low";

export interface Lead {
  id: string;
  businessName: string;
  address: string;
  phone: string;
  website: string;
  category: string;
  location: string;
}

export interface EnrichedLead extends Lead {
  summary: string;
  services: string[];
  score: LeadScore;
  scoreReason: string;
  emailFormat: string;
  enrichedAt: string;
}

export type ScrapingPhase = "idle" | "scraping" | "enriching" | "scoring" | "complete";

export interface ScrapingState {
  phase: ScrapingPhase;
  progress: number;
  total: number;
  currentLead: string;
  discoveredLeads: Lead[];
  enrichedLeads: EnrichedLead[];
}

export interface SearchParams {
  query: string;
  location: string;
  count: number;
}
