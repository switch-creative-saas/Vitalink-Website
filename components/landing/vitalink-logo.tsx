import { cn } from "@/lib/utils";

type VitaLinkLogoProps = {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
  /** Use the white wordmark on dark or coloured backgrounds. */
  tone?: "default" | "white";
};

// Official wordmark (1412×297); the icon sits to its left.
export const WORDMARK_SRC = "/brand/vitalink-wordmark.png";
export const WORDMARK_WHITE_SRC = "/brand/vitalink-wordmark-white.png";

export function VitaLinkLogo({
  className,
  showText = true,
  size = "md",
  tone = "default",
}: VitaLinkLogoProps) {
  const iconSizes = { sm: "w-8 h-8", md: "w-10 h-10", lg: "w-12 h-12" };
  const wordmarkSizes = { sm: "h-[18px]", md: "h-5", lg: "h-6" };

  return (
    <div className={cn("flex items-center gap-2.5 min-w-0", className)}>
      <img
        src="/logo.png"
        alt={showText ? "" : "VitaLink"}
        className={cn(iconSizes[size], "shrink-0")}
      />
      {showText && (
        <img
          src={tone === "white" ? WORDMARK_WHITE_SRC : WORDMARK_SRC}
          alt="VitaLink"
          width={1412}
          height={297}
          className={cn(wordmarkSizes[size], "w-auto shrink-0")}
        />
      )}
    </div>
  );
}
