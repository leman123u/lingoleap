interface ProgressBarProps {
  value: number;
  max: number;
  colorClass?: string;
  height?: string;
}

export function ProgressBar({ value, max, colorClass = 'bg-primary-container', height = 'h-2' }: ProgressBarProps) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className={`w-full bg-surface-container-highest rounded-full overflow-hidden ${height}`}>
      <div
        className={`${colorClass} ${height} rounded-full transition-all duration-500`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
