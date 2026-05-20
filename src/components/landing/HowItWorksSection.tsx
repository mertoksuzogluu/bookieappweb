import { AnimateIn } from "@/components/ui/AnimateIn";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { USER_FLOW } from "@/lib/constants";

export function HowItWorksSection() {
  return (
    <section className="px-5 py-12 md:px-8 md:py-16 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <AnimateIn>
          <GlassPanel variant="light" className="p-7 md:p-10">
            <h2 className="text-center font-serif text-2xl font-semibold text-evergreen">
              Nasıl çalışır
            </h2>
            <ol className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-4">
              {USER_FLOW.map((item) => (
                <li
                  key={item.step}
                  className="flex flex-col items-center rounded-xl border border-evergreen/8 bg-white/20 px-3 py-5 text-center"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-evergreen font-serif text-sm font-semibold text-ivory">
                    {item.step}
                  </span>
                  <p className="mt-3 text-sm font-medium leading-snug text-evergreen">
                    {item.title}
                  </p>
                  {item.detail ? (
                    <p className="mt-1 text-xs text-charcoal/50">{item.detail}</p>
                  ) : null}
                </li>
              ))}
            </ol>
          </GlassPanel>
        </AnimateIn>
      </div>
    </section>
  );
}
