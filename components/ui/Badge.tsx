"use client";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "blue" | "green" | "purple" | "amber";
  className?: string;
}

export function Badge({ children, variant = "blue", className = "" }: BadgeProps) {
  const colors = {
    blue: "bg-blue-500/10 border-blue-500/25 text-blue-400",
    green: "bg-emerald-500/10 border-emerald-500/25 text-emerald-400",
    purple: "bg-purple-500/10 border-purple-500/25 text-purple-400",
    amber: "bg-amber-500/10 border-amber-500/25 text-amber-400",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium tracking-wide border uppercase ${colors[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
