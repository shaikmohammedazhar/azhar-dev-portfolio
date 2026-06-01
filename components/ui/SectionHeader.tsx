"use client";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
}

export function SectionHeader({
  badge,
  title,
  highlight,
  subtitle,
  center = false,
}: SectionHeaderProps) {
  return (
    <div className={`mb-16 ${center ? "text-center" : ""}`}>
      {badge && (
        <div className={`mb-4 ${center ? "flex justify-center" : ""}`}>
          <span className="badge">{badge}</span>
        </div>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
        {title}{" "}
        {highlight && (
          <span className="gradient-text">{highlight}</span>
        )}
      </h2>
      {subtitle && (
        <p className="text-muted max-w-2xl leading-relaxed" style={center ? { margin: "0 auto" } : {}}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
