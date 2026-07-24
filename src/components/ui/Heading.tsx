import { cn } from "@/lib/utils";

interface HeadingProps {
  as?: "h1" | "h2" | "h3" | "h4";
  children: React.ReactNode;
  className?: string;
  gradient?: boolean;
}

const sizeMap = {
  h1: "text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight",
  h2: "text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight",
  h3: "text-xl sm:text-2xl font-semibold",
  h4: "text-lg font-semibold",
};

export function Heading({ as: Tag = "h2", children, className, gradient = false }: HeadingProps) {
  return (
    <Tag
      className={cn(
        sizeMap[Tag],
        "text-[var(--color-text-primary)]",
        gradient && "gradient-text",
        className
      )}
    >
      {children}
    </Tag>
  );
}

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-accent)]",
        className
      )}
    >
      <span className="h-px w-6 bg-[var(--color-accent)] rounded-full" />
      {children}
    </p>
  );
}
