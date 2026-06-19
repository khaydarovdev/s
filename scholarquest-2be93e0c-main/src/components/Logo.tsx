import logoAsset from "@/assets/scholarquest-logo.png.asset.json";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "full" | "mark" | "horizontal";
  invert?: boolean;
  className?: string;
}

export function Logo({ variant = "horizontal", invert = false, className }: LogoProps) {
  if (variant === "mark") {
    return (
      <img
        src={logoAsset.url}
        alt="ScholarQuest"
        className={cn("h-10 w-10 object-contain", invert && "invert", className)}
      />
    );
  }
  if (variant === "full") {
    return (
      <div className={cn("flex flex-col items-center gap-1", className)}>
        <img src={logoAsset.url} alt="ScholarQuest" className={cn("h-20 object-contain", invert && "invert")} />
      </div>
    );
  }
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <img src={logoAsset.url} alt="" className={cn("h-9 w-9 object-contain", invert && "invert")} />
      <div className="leading-none">
        <div className={cn("font-serif text-lg font-semibold tracking-tight", invert ? "text-parchment" : "text-ink")}>
          ScholarQuest
        </div>
        <div className={cn("text-[10px] uppercase tracking-[0.25em] mt-0.5", invert ? "text-parchment/60" : "text-muted-foreground")}>
          Alumni Network
        </div>
      </div>
    </div>
  );
}
