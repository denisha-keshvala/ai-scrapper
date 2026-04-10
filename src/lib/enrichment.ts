import { Lead, EnrichedLead, LeadScore } from "./types";
import { getServicesForCategory } from "./mockData";

const SUMMARIES: Record<string, string[]> = {
  dentist: [
    "A well-established dental practice serving the community with comprehensive oral care. Known for patient-centric approach and modern equipment.",
    "Full-service dental clinic offering preventive and cosmetic treatments. Strong online reviews highlight their painless procedures and friendly staff.",
    "Growing dental practice with a focus on family dentistry and orthodontics. Recently expanded facilities indicate strong business growth.",
  ],
  restaurant: [
    "Popular dining establishment with a diverse menu and warm ambiance. Consistently rated highly for food quality and customer service.",
    "Trendy eatery attracting a loyal clientele with farm-to-table offerings. Active social media presence drives strong foot traffic.",
    "Well-positioned restaurant with catering capabilities, suggesting diversified revenue streams. Good candidate for B2B partnerships.",
  ],
  lawyer: [
    "Reputable law firm with a strong track record in their specialty areas. Multiple partners suggest an established and financially stable practice.",
    "Growing legal practice with a focus on client accessibility and modern case management. Positive client testimonials indicate high satisfaction.",
    "Established legal firm serving both individuals and businesses. Strong community presence and involvement suggest excellent networking potential.",
  ],
  default: [
    "Professional services company with a solid reputation in the local market. Diversified service offerings indicate stability and growth potential.",
    "Growing enterprise with strong client relationships and expanding capabilities. Well-positioned for partnerships and B2B engagement.",
    "Established local business with consistent community involvement. Professional online presence and positive reviews suggest strong operations.",
  ],
};

const SCORE_REASONS: Record<LeadScore, string[]> = {
  High: [
    "Strong online presence, high review count, verified contact info, and active business operations.",
    "Multiple service lines, established brand presence, and recent growth indicators.",
    "High engagement metrics, premium positioning, and diversified revenue streams.",
  ],
  Medium: [
    "Moderate online presence with room for improvement. Contact info verified but engagement could be stronger.",
    "Decent brand awareness but limited online reviews. Shows potential for growth.",
    "Adequate business fundamentals but lacks standout differentiators.",
  ],
  Low: [
    "Limited online presence and few reviews. May be a newer or smaller operation.",
    "Minimal digital footprint and unverified contact details. Requires more research.",
    "Basic web presence with inconsistent information across platforms.",
  ],
};

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateScore(): LeadScore {
  const r = Math.random();
  if (r < 0.3) return "High";
  if (r < 0.7) return "Medium";
  return "Low";
}

function generateEmailFormat(businessName: string): string {
  const domain = businessName.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 15) + ".com";
  const formats = [`firstname@${domain}`, `first.last@${domain}`, `info@${domain}`, `contact@${domain}`];
  return pickRandom(formats);
}

export async function enrichLead(lead: Lead): Promise<EnrichedLead> {
  // Simulate AI processing delay
  await new Promise((r) => setTimeout(r, 200 + Math.random() * 400));

  const cat = lead.category || "default";
  const summaries = SUMMARIES[cat] || SUMMARIES.default;
  const allServices = getServicesForCategory(cat);
  const serviceCount = 2 + Math.floor(Math.random() * 3);
  const shuffled = [...allServices].sort(() => Math.random() - 0.5);
  const score = generateScore();

  return {
    ...lead,
    summary: pickRandom(summaries),
    services: shuffled.slice(0, serviceCount),
    score,
    scoreReason: pickRandom(SCORE_REASONS[score]),
    emailFormat: generateEmailFormat(lead.businessName),
    enrichedAt: new Date().toISOString(),
  };
}
