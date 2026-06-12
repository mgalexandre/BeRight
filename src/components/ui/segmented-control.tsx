import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SegmentedControlItem<T extends string> {
  value: T;
  label: string;
  icon?: ReactNode;
}

interface SegmentedControlProps<T extends string> {
  items: SegmentedControlItem<T>[];
  value: T;
  onValueChange: (value: T) => void;
  /** Width of each segment in px. */
  segmentWidth?: number;
  className?: string;
}

/**
 * Glassy iOS-style segmented control with a sliding thumb.
 * The active item's icon is tinted with the current `--accent` CSS variable.
 */
export function SegmentedControl<T extends string>({
  items,
  value,
  onValueChange,
  segmentWidth = 92,
  className,
}: SegmentedControlProps<T>) {
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.value === value),
  );

  return (
    <div
      role="tablist"
      className={cn(
        "relative flex rounded-[9px] p-[3px]",
        "border border-white/8 bg-white/4",
        "shadow-[inset_0_1px_2px_rgba(0,0,0,0.35)]",
        "backdrop-blur-xl",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-[3px] left-[3px] h-[calc(100%-6px)] rounded-[6.5px]",
          "border border-white/13 bg-gradient-to-b from-white/13 to-white/7",
          "shadow-[0_2px_6px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]",
          "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "motion-reduce:transition-none",
        )}
        style={{
          width: segmentWidth,
          transform: `translateX(${activeIndex * 100}%)`,
        }}
      />
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            role="tab"
            aria-selected={active}
            onClick={() => onValueChange(item.value)}
            style={{ width: segmentWidth }}
            className={cn(
              "relative z-1 flex h-[26px] items-center justify-center gap-1.5",
              "rounded-[6.5px] border-none bg-transparent",
              "text-xs font-medium tracking-wide",
              "cursor-pointer transition-colors duration-200",
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {item.icon && (
              <span
                className={cn(
                  "flex size-3.5 transition-colors duration-300 [&_svg]:size-full",
                  active && "text-(--accent-page)",
                )}
              >
                {item.icon}
              </span>
            )}
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
