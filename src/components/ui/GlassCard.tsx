import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glow?: boolean;
}

export function GlassCard({ children, className, glow = false, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl p-6 transition-all duration-300",
        glow ? "glass-glow bg-black/40 backdrop-blur-md" : "glass",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
