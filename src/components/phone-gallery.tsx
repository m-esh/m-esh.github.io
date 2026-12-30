import { CaseCaption } from "@/components/case-figure";

export type PhoneShot = { src: string; alt: string; label: string; caption: string };

// Phone screenshots at their real proportions. Three across from `sm` up;
// on a phone they'd stack into a very long column, so they swipe sideways.
export function PhoneGallery({ shots }: { shots: PhoneShot[] }) {
  return (
    <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-x-6 sm:gap-y-12 lg:gap-x-10 sm:overflow-visible sm:px-0 sm:pb-0">
      {shots.map((shot) => (
        <figure key={shot.src} className="flex w-[72%] shrink-0 snap-center flex-col gap-4 sm:w-auto">
          <div className="overflow-hidden rounded-[1.75rem] border border-border/60 bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={shot.src}
              alt={shot.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[390/844] w-full object-cover object-top"
            />
          </div>
          <CaseCaption title={shot.label}>{shot.caption}</CaseCaption>
        </figure>
      ))}
    </div>
  );
}
