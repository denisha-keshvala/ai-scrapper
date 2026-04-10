"use client";

import { useState, useMemo } from "react";
import { EnrichedLead, LeadScore } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScoreBadge } from "./ScoreBadge";
import { LeadDetailDrawer } from "./LeadDetailDrawer";
import { exportToCSV } from "@/lib/csvExport";
import { Download, Search, Users, TrendingUp, TrendingDown, Minus, ArrowUpDown } from "lucide-react";

interface ResultsDashboardProps {
  leads: EnrichedLead[];
  onNewSearch: () => void;
}

type SortKey = "businessName" | "score";

export function ResultsDashboard({ leads, onNewSearch }: ResultsDashboardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [scoreFilter, setScoreFilter] = useState<LeadScore | "All">("All");
  const [sortKey, setSortKey] = useState<SortKey>("score");
  const [sortAsc, setSortAsc] = useState(false);
  const [selectedLead, setSelectedLead] = useState<EnrichedLead | null>(null);

  const scoreCounts = useMemo(() => ({
    High: leads.filter((l) => l.score === "High").length,
    Medium: leads.filter((l) => l.score === "Medium").length,
    Low: leads.filter((l) => l.score === "Low").length,
  }), [leads]);

  const scoreOrder: Record<LeadScore, number> = { High: 3, Medium: 2, Low: 1 };

  const filtered = useMemo(() => {
    let result = leads;
    if (scoreFilter !== "All") result = result.filter((l) => l.score === scoreFilter);
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter((l) =>
        l.businessName.toLowerCase().includes(term) ||
        l.address.toLowerCase().includes(term) ||
        l.services.some((s) => s.toLowerCase().includes(term))
      );
    }
    result = [...result].sort((a, b) => {
      let cmp = 0;
      if (sortKey === "businessName") cmp = a.businessName.localeCompare(b.businessName);
      else cmp = scoreOrder[a.score] - scoreOrder[b.score];
      return sortAsc ? cmp : -cmp;
    });
    return result;
  }, [leads, scoreFilter, searchTerm, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(false); }
  };

  return (
    <div className="w-full max-w-6xl space-y-6 animate-slide-up">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10"><Users className="h-5 w-5 text-primary" /></div>
            <div><p className="text-2xl font-bold">{leads.length}</p><p className="text-xs text-muted-foreground">Total Leads</p></div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-score-high/10"><TrendingUp className="h-5 w-5 text-score-high" /></div>
            <div><p className="text-2xl font-bold">{scoreCounts.High}</p><p className="text-xs text-muted-foreground">High Score</p></div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-score-medium/10"><Minus className="h-5 w-5 text-score-medium" /></div>
            <div><p className="text-2xl font-bold">{scoreCounts.Medium}</p><p className="text-xs text-muted-foreground">Medium Score</p></div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-score-low/10"><TrendingDown className="h-5 w-5 text-score-low" /></div>
            <div><p className="text-2xl font-bold">{scoreCounts.Low}</p><p className="text-xs text-muted-foreground">Low Score</p></div>
          </CardContent>
        </Card>
      </div>

      {/* Filters & Actions */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          {(["All", "High", "Medium", "Low"] as const).map((f) => (
            <Button
              key={f}
              variant={scoreFilter === f ? "default" : "secondary"}
              size="sm"
              onClick={() => setScoreFilter(f)}
              className="text-xs"
            >
              {f} {f !== "All" && `(${scoreCounts[f]})`}
            </Button>
          ))}
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search leads..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-secondary border-border h-9 text-sm"
            />
          </div>
          <Button variant="outline" size="sm" onClick={() => exportToCSV(filtered)}>
            <Download className="h-4 w-4 mr-1" /> CSV
          </Button>
          <Button variant="secondary" size="sm" onClick={onNewSearch}>
            New Search
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="cursor-pointer" onClick={() => toggleSort("businessName")}>
                <div className="flex items-center gap-1">Business <ArrowUpDown className="h-3 w-3" /></div>
              </TableHead>
              <TableHead className="hidden md:table-cell">Address</TableHead>
              <TableHead className="hidden lg:table-cell">Phone</TableHead>
              <TableHead className="hidden xl:table-cell">Services</TableHead>
              <TableHead className="cursor-pointer" onClick={() => toggleSort("score")}>
                <div className="flex items-center gap-1">Score <ArrowUpDown className="h-3 w-3" /></div>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((lead) => (
              <TableRow
                key={lead.id}
                className="cursor-pointer border-border hover:bg-secondary/50 transition-colors"
                onClick={() => setSelectedLead(lead)}
              >
                <TableCell className="font-medium">{lead.businessName}</TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground text-sm">{lead.address}</TableCell>
                <TableCell className="hidden lg:table-cell text-muted-foreground text-sm font-mono">{lead.phone}</TableCell>
                <TableCell className="hidden xl:table-cell">
                  <div className="flex gap-1 flex-wrap">
                    {lead.services.slice(0, 2).map((s) => (
                      <span key={s} className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-secondary-foreground">{s}</span>
                    ))}
                    {lead.services.length > 2 && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">+{lead.services.length - 2}</span>
                    )}
                  </div>
                </TableCell>
                <TableCell><ScoreBadge score={lead.score} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {filtered.length === 0 && (
          <div className="text-center py-8 text-muted-foreground text-sm">No leads match your filters.</div>
        )}
      </div>

      <LeadDetailDrawer lead={selectedLead} open={!!selectedLead} onClose={() => setSelectedLead(null)} />
    </div>
  );
}
