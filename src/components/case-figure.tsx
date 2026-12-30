import { cn } from "@/lib/utils";

/** The one caption style for every picture and video in the case studies. */
export function CaseCaption({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <figcaption className="flex max-w-xl flex-col gap-1.5 text-sm">
      <span className="font-medium text-foreground">{title}</span>
      <span className="leading-relaxed text-muted-foreground">{children}</span>
    </figcaption>
  );
}

/** Media with its caption underneath, straight on the page background. */
export function CaseFigure({
  title,
  caption,
  className,
  children,
}: {
  title: string;
  caption: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <figure className={cn("flex flex-col gap-4", className)}>
      <div className="overflow-hidden rounded-xl">{children}</div>
      <CaseCaption title={title}>{caption}</CaseCaption>
    </figure>
  );
}
