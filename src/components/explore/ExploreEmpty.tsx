export function ExploreEmpty() {
  return (
    <div className="rounded-card border border-border bg-muted/30 p-8 text-center">
      <p className="text-foreground font-medium mb-2">No results found</p>
      <p className="text-sm text-muted-foreground">
        Try broadening your search or removing filters.
      </p>
    </div>
  );
}
