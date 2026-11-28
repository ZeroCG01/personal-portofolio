import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  href?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      href,
      target,
      rel,
      download,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-semibold rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D9BF0] disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer";

    const variantStyles = {
      primary: "bg-[#1D9BF0] hover:bg-[#1A8CD8] text-white shadow-sm",
      secondary:
        "border border-[#536471] hover:border-[#71767B] text-[#E7E9EA] hover:bg-[#16181C]",
      ghost:
        "text-[#71767B] hover:text-[#1D9BF0] hover:bg-[#1D9BF0]/10",
      danger: "bg-[#F4212E] hover:bg-[#DC1E29] text-white",
    };

    const sizeStyles = {
      sm: "text-xs px-3 py-1 min-h-[32px]",
      md: "text-sm px-4 py-1.5 min-h-[36px]",
      lg: "text-base px-6 py-2.5 min-h-[44px]",
    };

    const combinedClasses = cn(
      baseStyles,
      variantStyles[variant],
      sizeStyles[size],
      className
    );

    if (href) {
      return (
        <a
          href={href}
          target={target}
          download={download}
          rel={rel || (target === "_blank" ? "noopener noreferrer" : undefined)}
          className={combinedClasses}
        >
          {children}
        </a>
      );
    }

    return (
      <button ref={ref} className={combinedClasses} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
