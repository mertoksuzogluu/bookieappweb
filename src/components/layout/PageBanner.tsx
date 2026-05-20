interface PageBannerProps {
  overline?: string;
  title: string;
  description?: string;
}

export function PageBanner({ overline, title, description }: PageBannerProps) {
  return (
    <div className="border-b border-evergreen/10 bg-ivory px-5 pb-8 pt-20 md:px-8 md:pb-10 md:pt-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {overline && (
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-evergreen/70">
            {overline}
          </p>
        )}
        <h1 className="font-serif text-2xl font-semibold leading-tight text-evergreen md:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/70 md:text-base">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
