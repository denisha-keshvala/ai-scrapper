"use client";

import { useState } from "react";
import { Search, MapPin, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { SearchParams } from "@/lib/types";

interface SearchFormProps {
  onSearch: (params: SearchParams) => void;
  isLoading: boolean;
}

export function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [count, setCount] = useState(20);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || !location.trim()) return;
    onSearch({ query: query.trim(), location: location.trim(), count });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl space-y-6">
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="e.g. Dentists, Restaurants, Law Firms..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-11 h-12 bg-secondary border-border text-foreground placeholder:text-muted-foreground text-base"
            disabled={isLoading}
          />
        </div>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="e.g. Chicago, IL or New York, NY"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="pl-11 h-12 bg-secondary border-border text-foreground placeholder:text-muted-foreground text-base"
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Number of leads</span>
          <span className="text-sm font-mono font-semibold text-primary">{count}</span>
        </div>
        <Slider
          value={[count]}
          onValueChange={(v) => setCount(v[0])}
          min={5}
          max={50}
          step={5}
          disabled={isLoading}
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>5</span>
          <span>50</span>
        </div>
      </div>

      <Button
        type="submit"
        disabled={isLoading || !query.trim() || !location.trim()}
        className="w-full h-12 text-base font-semibold glow-primary"
        size="lg"
      >
        <Zap className="mr-2 h-5 w-5" />
        {isLoading ? "Scraping in progress..." : "Start Scraping"}
      </Button>
    </form>
  );
}
