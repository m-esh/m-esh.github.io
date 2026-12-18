export type Feature = { title: string; body: string };

// Smaller features that don't need a screenshot of their own.
export function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((f) => (
        <div key={f.title} className="flex flex-col gap-1.5 border-t border-border/40 pt-5">
          <dt className="font-display text-lg font-semibold tracking-tight">{f.title}</dt>
          <dd className="leading-relaxed text-muted-foreground">{f.body}</dd>
        </div>
      ))}
    </dl>
  );
}
