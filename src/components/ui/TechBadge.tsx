import { cn } from "@/lib/utils";

interface TechBadgeProps {
  label: string;
  className?: string;
}

export function TechBadge({ label, className }: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        "bg-[var(--color-surface-2)] text-[var(--color-text-secondary)]",
        "border border-[var(--color-border)] transition-colors duration-150",
        "hover:border-[var(--color-accent)] hover:text-[var(--color-text-primary)]",
        className
      )}
    >
      {label}
    </span>
  );
}
