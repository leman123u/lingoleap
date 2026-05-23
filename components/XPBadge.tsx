interface XPBadgeProps {
  xp: number;
  level: number;
}

export function XPBadge({ xp, level }: XPBadgeProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="bg-primary-container text-white text-xs font-semibold px-2 py-0.5 rounded-full font-body">
        LVL {level}
      </span>
      <span className="text-primary font-semibold text-sm font-body">{xp} XP</span>
    </div>
  );
}
