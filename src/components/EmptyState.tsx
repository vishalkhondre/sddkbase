interface EmptyStateProps {
  title: string;
  message: string;
  actionLabel?: string;
  actionHref?: string;
}

export function EmptyState({ title, message, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <div className="text-center py-16 px-4">
      <div className="text-5xl mb-4 text-slate-300">&#128269;</div>
      <h3 className="text-lg font-semibold text-slate-700 mb-2">{title}</h3>
      <p className="text-sm text-muted max-w-md mx-auto">{message}</p>
      {actionLabel && actionHref && (
        <a
          href={actionHref}
          className="inline-block mt-4 px-4 py-2 text-sm bg-primary text-white rounded hover:bg-blue-800 transition-colors"
        >
          {actionLabel}
        </a>
      )}
    </div>
  );
}
