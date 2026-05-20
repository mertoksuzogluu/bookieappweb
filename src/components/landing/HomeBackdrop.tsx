import Image from "next/image";
import { type ReactNode } from "react";

export function HomeBackdrop({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate pb-4">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop&q=80"
          alt=""
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ivory/78 backdrop-blur-md" />
        <div className="absolute inset-0 bg-gradient-to-b from-evergreen/15 via-ivory/90 to-ivory" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
