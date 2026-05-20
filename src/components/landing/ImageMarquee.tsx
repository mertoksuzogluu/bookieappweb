import Image from "next/image";
import { MARQUEE_IMAGES } from "@/lib/constants";

export function ImageMarquee() {
  const items = [...MARQUEE_IMAGES, ...MARQUEE_IMAGES, ...MARQUEE_IMAGES];

  return (
    <section className="overflow-hidden border-y border-evergreen/10 bg-evergreen py-4">
      <div className="flex w-max animate-marquee gap-4">
        {items.map((src, i) => (
          <div
            key={`marquee-${i}`}
            className="relative h-[7.5rem] w-[11rem] shrink-0 overflow-hidden rounded-xl md:h-32 md:w-[12.5rem]"
          >
            <Image
              src={src}
              alt=""
              fill
              className="object-cover"
              sizes="200px"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
