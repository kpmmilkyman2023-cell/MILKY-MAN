import { cn } from "@/lib/utils";
import { Milk } from "lucide-react";

interface BrandLogoProps {
  className?: string;
  variant?: "default" | "compact" | "onDark";
}

export function BrandLogo({ className, variant = "default" }: BrandLogoProps) {
  const onDark = variant === "onDark";
  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <div
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-xl shadow-soft",
          onDark
            ? "bg-white text-primary"
            : "bg-primary text-primary-foreground",
        )}
      >
        <Milk className="h-5 w-5" strokeWidth={2.4} />
      </div>
      {variant !== "compact" && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-lg font-extrabold tracking-tight",
              onDark ? "text-white" : "text-primary",
            )}
          >
            D+ Milky Man
          </span>
          <span
            className={cn(
              "text-[10px] font-medium uppercase tracking-[0.18em]",
              onDark ? "text-white/70" : "text-muted-foreground",
            )}
          >
            Fresh Every Morning
          </span>
        </div>
      )}
    </div>
  );
}
