interface FilterChipProps {
  label: string;
  onRemove: () => void;
}

export function FilterChip({ label, onRemove }: FilterChipProps) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 text-sm bg-accent text-accent-foreground rounded-full">
      <span>{label}</span>
      <button
        type="button"
        onClick={onRemove}
        className="w-4 h-4 flex items-center justify-center rounded-full hover:bg-primary/10 transition-colors"
        aria-label={`Remove filter ${label}`}
      >
        &times;
      </button>
    </span>
  );
}
