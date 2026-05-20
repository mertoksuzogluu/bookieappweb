import Image from "next/image";

interface PhoneMockupProps {
  className?: string;
  size?: "md" | "lg";
  floating?: boolean;
}

/** Full device mockup asset — no extra crop or frame */
const ASPECT = 1672 / 941;

const config = {
  md: { width: 248 },
  lg: { width: 280 },
};

export function PhoneMockup({
  className = "",
  size = "lg",
  floating = true,
}: PhoneMockupProps) {
  const { width } = config[size];
  const height = Math.round(width * ASPECT);

  return (
    <div className={`flex justify-center ${className}`}>
      <div className={floating ? "animate-float" : ""}>
        <Image
          src="/brand/splash_screen_example.png"
          alt="Bookie App ekranı"
          width={width}
          height={height}
          className="h-auto w-auto max-w-[min(280px,84vw)] drop-shadow-[0_28px_48px_-10px_rgba(4,42,43,0.4)]"
          style={{ width, height: "auto" }}
          sizes={`${width}px`}
          priority={size === "lg"}
        />
      </div>
    </div>
  );
}
