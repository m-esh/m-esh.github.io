import { certifications } from "@/data/profile";
import { SectionHeading } from "@/components/section-heading";

export function Certifications() {
  return (
    <section id="certifications" className="relative scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading title="Certifications" />

        <ul className="mt-10 border-t border-border/60">
          {certifications.map((cert) => (
            <li
              key={cert.name}
              className="grid gap-x-8 gap-y-1 border-b border-border/60 py-5 sm:grid-cols-[1.2fr_1fr_auto] sm:items-baseline"
            >
              <h3 className="font-display text-lg font-semibold tracking-tight">{cert.name}</h3>
              <p className="text-muted-foreground">{cert.issuer}</p>
              <p className="tabular-nums text-muted-foreground sm:min-w-24 sm:text-right">{cert.year}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
