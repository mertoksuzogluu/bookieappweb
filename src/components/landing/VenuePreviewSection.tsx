import Image from "next/image";
import { AnimateIn, StaggerGrid } from "@/components/ui/AnimateIn";
import { VENUE_PREVIEW } from "@/lib/constants";

export function VenuePreviewSection() {
  return (
    <section className="px-5 py-12 md:px-8 md:py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <AnimateIn className="mb-8">
          <h2 className="font-serif text-2xl font-semibold text-evergreen md:text-3xl">
            Seçilmiş mekanlar
          </h2>
        </AnimateIn>

        <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {VENUE_PREVIEW.map((venue) => (
            <article
              key={venue.title}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl"
            >
              <Image
                src={venue.image}
                alt={venue.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-evergreen/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="font-serif text-lg text-ivory">{venue.title}</span>
              </div>
            </article>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
