import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/cn";

type Props = {
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  compact?: boolean;
  /**
   * White rounded backdrop behind the logo (e.g. footer on dark bg).
   * Header: keep `chip` false for transparent PNG.
   */
  chip?: boolean;
  /** Soft edge readout on dark glass header — no solid box. */
  onDarkBackground?: boolean;
};

export function BrandLogo({
  className,
  width = 200,
  height = 62,
  priority,
  compact = false,
  chip = false,
  onDarkBackground = false,
}: Props) {
  const w = compact ? Math.round(width * 0.62) : width;
  const h = compact ? Math.round(height * 0.62) : height;

  return (
    <Link
      href="/"
      className={cn(
        "relative flex shrink-0 items-center justify-center self-center transition-opacity hover:opacity-90",
        chip &&
          "rounded-xl bg-white/95 px-2 py-1.5 shadow-md ring-1 ring-white/30 backdrop-blur-sm sm:px-2.5 sm:py-2",
        className
      )}
      aria-label={`${SITE.name} — home`}
    >
      <Image
        src={SITE.logoPath}
        alt="Aerofix Handyman Services logo"
        width={w}
        height={h}
        priority={priority}
        className={cn(
          "h-auto max-h-[50px] w-auto object-contain object-center sm:max-h-[54px] md:max-h-[58px]",
          compact && "max-h-[40px] sm:max-h-[44px]",
          !compact && "min-w-0 max-w-[132px] sm:max-w-[154px] md:max-w-[176px]",
          compact && "max-w-[96px] sm:max-w-[108px]",
          onDarkBackground &&
            "drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] drop-shadow-[0_0_1px_rgba(255,255,255,0.25)]"
        )}
        sizes={compact ? "108px" : "(max-width: 768px) 140px, 180px"}
      />
    </Link>
  );
}
