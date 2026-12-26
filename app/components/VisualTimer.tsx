'use client'

import { useEffect, useState } from 'react'
import { formatTime } from '@/app/lib/format-time'

interface VisualTimerProps {
  isVisible: boolean
  isRunning: boolean
  onToggleVisibility: () => void
  shouldReset: boolean
}

export default function VisualTimer({ isVisible, isRunning, onToggleVisibility, shouldReset }: VisualTimerProps) {
  const [elapsedMs, setElapsedMs] = useState(0)

  useEffect(() => {
    if (!isRunning) return
    let startTime: number | null = null
    let frameId: number
    function tick(ts: number) {
      if (startTime === null) startTime = ts
      setElapsedMs(ts - startTime)
      frameId = requestAnimationFrame(tick)
    }
    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [isRunning, shouldReset])

  const displayedMs = isRunning ? elapsedMs : 0

  return (
    <div className="inline-flex h-9 items-center overflow-hidden rounded-xl border border-[var(--border-muted)] bg-[var(--bg-surface)]">
      {isVisible && (
        <span className="px-1.5 font-mono text-xs font-semibold tabular-nums text-[var(--accent)] sm:min-w-[96px] sm:px-3 sm:text-sm">
          {formatTime(displayedMs)}
        </span>
      )}
      <button
        type="button"
        onClick={onToggleVisibility}
        className={[
          'flex h-full min-w-8 items-center justify-center border-l border-[var(--border-subtle)] px-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)] sm:px-3',
          isVisible
            ? 'text-[var(--text-muted)] hover:text-[var(--accent)]'
            : 'text-[var(--accent)]',
        ].join(' ')}
        aria-label={isVisible ? 'Ocultar cronómetro' : 'Mostrar cronómetro'}
      >
        <span className="hidden sm:inline">{isVisible ? 'Ocultar' : 'Timer'}</span>
        <svg className="size-4 sm:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="13" r="8" />
          <path d="M12 9v4l3 2M9 2h6" />
        </svg>
      </button>
    </div>
  )
}
