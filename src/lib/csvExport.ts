import { EnrichedLead } from "./types";

export function exportToCSV(leads: EnrichedLead[], filename = "prospect-miner-leads.csv") {
  const headers = [
    "Business Name", "Address", "Phone", "Website", "Category",
    "AI Summary", "Services", "Lead Score", "Score Reason", "Email Format", "Enriched At",
  ];

  const rows = leads.map((l) => [
    l.businessName, l.address, l.phone, l.website, l.category,
    l.summary, l.services.join("; "), l.score, l.scoreReason, l.emailFormat, l.enrichedAt,
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
