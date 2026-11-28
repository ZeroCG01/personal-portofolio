import React from "react";
import { cn } from "@/lib/utils";

export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "mono" | "default" | "accent" | "success";
}

export function Chip({
  children,
  className,
  variant = "mono",
  ...props
}: ChipProps) {
  const variantStyles = {
    mono: "font-mono text-[11px] bg-[#202327] text-[#8B98A5] border border-[#2F3336]",
    default:
      "font-sans text-xs bg-[#16181C] text-[#E7E9EA] border border-[#2F3336]",
    accent:
      "font-sans text-[11px] font-semibold bg-[#1D9BF0]/15 text-[#1D9BF0] border border-[#1D9BF0]/30",
    success:
      "font-sans text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-md transition-colors",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

