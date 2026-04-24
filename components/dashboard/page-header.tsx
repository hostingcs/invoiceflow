export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 pb-6 border-b border-ink-100">
      <div>
        <h1 className="font-display text-4xl tracking-tight text-ink-900">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 text-sm text-ink-500 max-w-xl">{description}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}
