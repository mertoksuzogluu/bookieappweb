import Image from "next/image";

interface PhoneMockupProps {
  className?: string;
  size?: "md" | "lg";
  floating?: boolean;
  /** Optional evergreen mat if outer canvas shows white */
  mat?: boolean;
}

const ASPECT = 4680 / 2632;

const config = {
  md: { width: 248 },
  lg: { width: 280 },
};

export function PhoneMockup({
  className = "",
  size = "lg",
  floating = true,
  mat = false,
}: PhoneMockupProps) {
  const { width } = config[size];
  const height = Math.round(width * ASPECT);

  const image = (
    <Image
      src="/brand/phone_mockup.png"
      alt="Bookie App ekranı"
      width={width}
      height={height}
      className="h-auto max-w-[min(280px,84vw)] drop-shadow-[0_24px_44px_-12px_rgba(4,42,43,0.38)]"
      style={{ width, height: "auto" }}
      sizes={`${width}px`}
      priority={size === "lg"}
    />
  );

  return (
    <div className={`flex justify-center ${className}`}>
      <div className={floating ? "animate-float" : ""}>
        {mat ? (
          <div className="rounded-[1.75rem] bg-gradient-to-br from-evergreen via-evergreen-mid to-evergreen-light px-5 py-6 md:px-6 md:py-7">
            {image}
          </div>
        ) : (
          image
        )}
      </div>
    </div>
  );
}
