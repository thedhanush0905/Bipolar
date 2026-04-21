import { motion } from 'framer-motion'
import { useMode } from '../context/ModeContext.jsx'

function ModeToggle({ compact = false }) {
  const { isChaos, toggleMode } = useMode()

  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-pressed={isChaos}
      className={`relative inline-flex items-center rounded-full border border-[var(--border)] p-1 text-sm font-semibold ${
        compact ? 'bg-[var(--surface)]' : 'bg-[var(--surface-strong)]'
      }`}
    >
      <span className="sr-only">Toggle calm or chaos mode</span>
      <span className="relative grid grid-cols-2 gap-1 rounded-full">
        <span className="px-4 py-2 text-center text-[var(--muted)]">Stable</span>
        <span className="px-4 py-2 text-center text-[var(--muted)]">Unstable</span>
      </span>
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        className="absolute left-1 top-1 h-[calc(100%-8px)] w-[calc(50%-4px)] rounded-full bg-[var(--accent-strong)] shadow-lg shadow-[color-mix(in_srgb,var(--accent)_34%,transparent)]"
        animate={{ x: isChaos ? '100%' : '0%' }}
      />
      <span className="absolute inset-0 z-10 grid grid-cols-2 items-center px-1 text-xs font-bold uppercase tracking-[0.26em] text-white">
        <span className="relative z-10">Stable</span>
        <span className="relative z-10">Unstable</span>
      </span>
    </button>
  )
}

export default ModeToggle