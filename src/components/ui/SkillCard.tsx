"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Skill } from "@/types";

interface SkillCardProps {
  skill: Skill;
  className?: string;
}

function SkillIcon({ icon, name }: { icon: string; name: string }) {
  const [errored, setErrored] = useState(false);

  if (errored) return <SkillLetterBadge name={name} />;

  const src = icon.startsWith("http")
    ? icon
    : `https://cdn.simpleicons.org/${icon}`;

  return (
    <img
      src={src}
      alt={`${name} logo`}
      width={16}
      height={16}
      className="size-4 object-contain shrink-0"
      onError={() => setErrored(true)}
    />
  );
}

function SkillLetterBadge({ name }: { name: string }) {
  return (
    <span
      className="size-4 shrink-0 rounded-sm flex items-center justify-center text-[9px] font-bold leading-none bg-[var(--color-surface-3)] text-[var(--color-text-muted)]"
      aria-hidden="true"
    >
      {name[0].toUpperCase()}
    </span>
  );
}

export function SkillCard({ skill, className }: SkillCardProps) {
  return (
    <div
      className={cn(
        "group flex items-center gap-2.5 rounded-lg px-3.5 py-2.5",
        "bg-[var(--color-surface-1)] border border-[var(--color-border)]",
        "transition-all duration-200 hover:border-[var(--color-accent)] hover:bg-[var(--color-surface-2)]",
        className
      )}
    >
      {skill.icon ? (
        <SkillIcon icon={skill.icon} name={skill.name} />
      ) : (
        <SkillLetterBadge name={skill.name} />
      )}
      <span className="text-sm font-medium text-[var(--color-text-secondary)] group-hover:text-[var(--color-text-primary)] transition-colors duration-200 truncate leading-none">
        {skill.name}
      </span>
    </div>
  );
}
