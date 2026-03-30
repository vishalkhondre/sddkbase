const typeScale = [
  { name: "Display", size: "text-4xl", weight: "font-bold", px: "36px", usage: "Hero sections, landing pages" },
  { name: "H1", size: "text-3xl", weight: "font-bold", px: "30px", usage: "Page titles" },
  { name: "H2", size: "text-2xl", weight: "font-semibold", px: "24px", usage: "Section headers" },
  { name: "H3", size: "text-xl", weight: "font-semibold", px: "20px", usage: "Card titles, subsections" },
  { name: "H4", size: "text-lg", weight: "font-semibold", px: "18px", usage: "Widget headers" },
  { name: "Body Large", size: "text-base", weight: "font-normal", px: "16px", usage: "Primary body text" },
  { name: "Body", size: "text-sm", weight: "font-normal", px: "14px", usage: "Default body, UI text" },
  { name: "Caption", size: "text-xs", weight: "font-normal", px: "12px", usage: "Labels, help text, metadata" },
  { name: "Overline", size: "text-[10px]", weight: "font-medium", px: "10px", usage: "Section labels, tags" },
];

export default function TypographyPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Typography</h1>
      <p className="rrds-page-subtitle">
        Inter is the primary typeface. It provides excellent readability for data-dense enterprise UIs.
      </p>

      <div className="rrds-card mb-8">
        <h2 className="text-lg font-semibold mb-4">Font Stack</h2>
        <code className="rrds-code block">"Inter", "Segoe UI", "Roboto", sans-serif</code>
      </div>

      <h2 className="text-lg font-semibold mb-4">Type Scale</h2>
      <div className="space-y-1">
        {typeScale.map((t) => (
          <div key={t.name} className="rrds-card flex items-baseline gap-6 py-4">
            <div className="w-28 shrink-0">
              <span className="text-xs font-medium text-muted-foreground">{t.name}</span>
              <span className="block text-[10px] text-muted-foreground font-mono">{t.px}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className={`${t.size} ${t.weight} truncate`}>
                The quick brown fox jumps over the lazy dog
              </p>
            </div>
            <div className="hidden md:block w-48 shrink-0">
              <span className="text-xs text-muted-foreground">{t.usage}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold mb-4">Font Weights</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { w: "font-light", label: "Light (300)" },
            { w: "font-normal", label: "Regular (400)" },
            { w: "font-medium", label: "Medium (500)" },
            { w: "font-semibold", label: "Semibold (600)" },
            { w: "font-bold", label: "Bold (700)" },
          ].map((f) => (
            <div key={f.label} className="rrds-card text-center">
              <p className={`text-2xl ${f.w} mb-2`}>Aa</p>
              <p className="text-xs text-muted-foreground">{f.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
