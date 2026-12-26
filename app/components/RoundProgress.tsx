import type { RoundStats } from '@/app/lib/round-stats'

export default function RoundProgress({ roundStats }: { roundStats: RoundStats }) {
  const pct =
    roundStats.roundSize > 0
      ? Math.round((roundStats.completed / roundStats.roundSize) * 100)
      : 0

  return (
    <div className="flex items-center gap-3" aria-label={`Ronda ${roundStats.completed} de ${roundStats.roundSize}`}>
      <span className="shrink-0 text-xs font-semibold tabular-nums text-[var(--text-secondary)]">
        Ronda {roundStats.completed}/{roundStats.roundSize}
      </span>

      <div
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--border-subtle)]"
        role="progressbar"
        aria-label="Progreso de ronda"
        aria-valuenow={roundStats.completed}
        aria-valuemin={0}
        aria-valuemax={roundStats.roundSize}
      >
        <div
          className="h-full rounded-full transition-[width] duration-300 ease-out"
          style={{
            width: `${pct}%`,
            background: 'linear-gradient(90deg, var(--accent) 0%, var(--accent-sky) 100%)',
          }}
        />
      </div>
    </div>
  )
}
