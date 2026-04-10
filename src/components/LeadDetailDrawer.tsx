"use client";

import { EnrichedLead } from "@/lib/types";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Building2, MapPin, Phone, Globe, Mail, Sparkles, BarChart3 } from "lucide-react";
import { ScoreBadge } from "./ScoreBadge";

interface LeadDetailDrawerProps {
  lead: EnrichedLead | null;
  open: boolean;
  onClose: () => void;
}

export function LeadDetailDrawer({ lead, open, onClose }: LeadDetailDrawerProps) {
  if (!lead) return null;

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg bg-card border-border overflow-y-auto">
        <SheetHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div>
              <SheetTitle className="text-xl text-foreground">{lead.businessName}</SheetTitle>
              <SheetDescription className="text-muted-foreground capitalize">{lead.category}</SheetDescription>
            </div>
            <ScoreBadge score={lead.score} size="lg" />
          </div>
        </SheetHeader>

        <div className="space-y-6 mt-2">
          {/* Contact Info */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Contact</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span>{lead.address}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span>{lead.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Globe className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <a href={lead.website} className="text-primary hover:underline truncate">{lead.website}</a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <span className="font-mono text-xs">{lead.emailFormat}</span>
              </div>
            </div>
          </div>

          {/* AI Summary */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent" />
              <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">AI Summary</h4>
            </div>
            <p className="text-sm leading-relaxed bg-secondary/50 rounded-lg p-3 border border-border">
              {lead.summary}
            </p>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Services</h4>
            <div className="flex flex-wrap gap-2">
              {lead.services.map((service) => (
                <Badge key={service} variant="secondary" className="text-xs">
                  {service}
                </Badge>
              ))}
            </div>
          </div>

          {/* Score Details */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-primary" />
              <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Score Analysis</h4>
            </div>
            <p className="text-sm leading-relaxed bg-secondary/50 rounded-lg p-3 border border-border">
              {lead.scoreReason}
            </p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
