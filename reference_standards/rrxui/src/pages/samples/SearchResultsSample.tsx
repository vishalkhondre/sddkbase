import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Grid3X3, List, SlidersHorizontal, X } from "lucide-react";

const allResults = [
  { id: 1, title: "Bearing Assembly A-200", category: "Components", status: "In Stock", description: "High-precision angular contact bearing for motor assemblies. Rated for 15,000 RPM.", tags: ["bearing", "motor", "precision"], updated: "2 hours ago" },
  { id: 2, title: "Conveyor Drive Unit CDU-500", category: "Assemblies", status: "Low Stock", description: "Complete conveyor drive unit with integrated gearbox and mounting hardware.", tags: ["conveyor", "drive", "gearbox"], updated: "1 day ago" },
  { id: 3, title: "Coupling Flex-Guard 300", category: "Components", status: "In Stock", description: "Flexible coupling with guard for shaft connections up to 150mm diameter.", tags: ["coupling", "shaft", "flexible"], updated: "3 days ago" },
  { id: 4, title: "Motor Controller MC-1200", category: "Electronics", status: "Out of Stock", description: "Variable frequency drive controller for industrial motor applications.", tags: ["motor", "controller", "VFD"], updated: "5 days ago" },
  { id: 5, title: "Gearbox Planetary PG-800", category: "Assemblies", status: "In Stock", description: "Planetary gearbox with 20:1 ratio, suitable for heavy-duty conveyors.", tags: ["gearbox", "planetary", "heavy-duty"], updated: "1 week ago" },
  { id: 6, title: "Seal Kit SK-Universal", category: "Accessories", status: "In Stock", description: "Universal seal kit compatible with most bearing housings.", tags: ["seal", "bearing", "maintenance"], updated: "2 weeks ago" },
];

const categories = ["All", "Components", "Assemblies", "Electronics", "Accessories"];

export default function SearchResultsSample() {
  const [query, setQuery] = useState("bearing");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeFilters, setActiveFilters] = useState<string[]>(["In Stock"]);
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  const filtered = allResults.filter((r) => {
    const matchesQuery = !query || r.title.toLowerCase().includes(query.toLowerCase()) || r.description.toLowerCase().includes(query.toLowerCase()) || r.tags.some(t => t.toLowerCase().includes(query.toLowerCase()));
    const matchesCategory = selectedCategory === "All" || r.category === selectedCategory;
    const matchesFilter = activeFilters.length === 0 || activeFilters.includes(r.status);
    return matchesQuery && matchesCategory && matchesFilter;
  });

  const removeFilter = (f: string) => setActiveFilters(prev => prev.filter(x => x !== f));

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Search Results</h1>
      <p className="text-muted-foreground text-sm">Pattern for search results with filters, sorting, and view modes.</p>

      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input className="pl-9" placeholder="Search assets, components, parts..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <Button variant="outline"><SlidersHorizontal className="h-4 w-4 mr-1" /> Filters</Button>
        <Select defaultValue="relevance">
          <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="relevance">Relevance</SelectItem>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="oldest">Oldest</SelectItem>
            <SelectItem value="name">Name A–Z</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-muted-foreground">Active filters:</span>
          {activeFilters.map(f => (
            <Badge key={f} variant="secondary" className="gap-1 cursor-pointer" onClick={() => removeFilter(f)}>
              {f} <X className="h-3 w-3" />
            </Badge>
          ))}
          <button className="text-xs text-destructive hover:underline" onClick={() => setActiveFilters([])}>Clear all</button>
        </div>
      )}

      <div className="flex gap-6">
        {/* Sidebar Filters */}
        <div className="w-48 shrink-0 space-y-4 hidden md:block">
          <div>
            <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2">Category</h3>
            {categories.map(cat => (
              <button key={cat} onClick={() => setSelectedCategory(cat)} className={`block w-full text-left text-sm px-2 py-1.5 rounded ${selectedCategory === cat ? "bg-accent text-accent-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}>
                {cat}
              </button>
            ))}
          </div>
          <Separator />
          <div>
            <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2">Status</h3>
            {["In Stock", "Low Stock", "Out of Stock"].map(status => (
              <label key={status} className="flex items-center gap-2 py-1 text-sm text-muted-foreground cursor-pointer">
                <Checkbox checked={activeFilters.includes(status)} onCheckedChange={(checked) => {
                  if (checked) setActiveFilters(prev => [...prev, status]);
                  else removeFilter(status);
                }} />
                {status}
              </label>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">{filtered.length} result{filtered.length !== 1 ? "s" : ""} found</p>
            <div className="flex gap-1">
              <Button variant={viewMode === "list" ? "secondary" : "ghost"} size="icon" className="h-8 w-8" onClick={() => setViewMode("list")}><List className="h-4 w-4" /></Button>
              <Button variant={viewMode === "grid" ? "secondary" : "ghost"} size="icon" className="h-8 w-8" onClick={() => setViewMode("grid")}><Grid3X3 className="h-4 w-4" /></Button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <Card><CardContent className="p-12 text-center">
              <Search className="h-10 w-10 text-muted-foreground/40 mx-auto mb-3" />
              <h3 className="font-medium text-foreground">No results found</h3>
              <p className="text-sm text-muted-foreground mt-1">Try adjusting your search or filters.</p>
            </CardContent></Card>
          ) : (
            <div className={viewMode === "grid" ? "grid sm:grid-cols-2 gap-3" : "space-y-3"}>
              {filtered.map(item => (
                <Card key={item.id} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1 flex-1">
                        <h3 className="text-sm font-semibold text-foreground hover:text-primary">{item.title}</h3>
                        <p className="text-xs text-muted-foreground line-clamp-2">{item.description}</p>
                        <div className="flex items-center gap-2 pt-1 flex-wrap">
                          <Badge variant="outline" className="text-[10px]">{item.category}</Badge>
                          <Badge className={`text-[10px] ${item.status === "In Stock" ? "bg-success/10 text-success border-success/20" : item.status === "Low Stock" ? "bg-yellow-500/10 text-yellow-600 border-yellow-500/20" : "bg-destructive/10 text-destructive border-destructive/20"}`}>
                            {item.status}
                          </Badge>
                          <span className="text-[10px] text-muted-foreground">{item.updated}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
