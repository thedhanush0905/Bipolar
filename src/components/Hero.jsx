import { motion } from 'framer-motion'
import { useMode } from '../context/ModeContext.jsx'
import { pageFade, staggerGroup, revealUp } from '../animations/motionVariants.js'

function Hero({ copy, onExplore }) {
  const { isChaos } = useMode()
  const secondaryHref = copy.hero.secondaryHref || '#case-studies'

  return (
    <section id="home" className="container-shell relative isolate flex min-h-[calc(100vh-5.5rem)] items-center py-14 md:py-20">
      <motion.div
        variants={staggerGroup}
        initial="initial"
        animate="animate"
        className="grid w-full gap-10 lg:grid-cols-[1.05fr_0.95fr]"
      >
        <div className="flex flex-col justify-center">
          <motion.p variants={revealUp} className="section-label mb-4">
            {copy.hero.kicker}
          </motion.p>
          <motion.h1
            variants={pageFade}
            className={`display-font glitch-text max-w-4xl text-balance text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl ${
              isChaos ? 'chaos-burst' : ''
            }`}
            data-text={copy.hero.headline}
          >
            {copy.hero.headline}
          </motion.h1>
          <motion.p variants={revealUp} className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)] md:text-xl">
            {copy.hero.subtext}
          </motion.p>
          <motion.div variants={revealUp} className="mt-10 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={onExplore}
              className="rounded-full bg-[var(--accent-strong)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/10 hover:-translate-y-0.5"
            >
              {copy.hero.primaryCta}
            </button>
            <a
              href={secondaryHref}
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--text)] hover:-translate-y-0.5"
            >
              {copy.hero.secondaryCta}
            </a>
          </motion.div>
        </div>

          <motion.div variants={pageFade} className="glass-panel chaos-card relative overflow-hidden rounded-[2rem] p-6 md:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,color-mix(in_srgb,var(--accent)_25%,transparent),transparent_40%),radial-gradient(circle_at_20%_70%,color-mix(in_srgb,var(--accent-strong)_18%,transparent),transparent_35%),linear-gradient(145deg,var(--hero-a),var(--hero-b),var(--hero-c))] opacity-80" />
          <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[linear-gradient(90deg,transparent_0,transparent_45%,rgba(255,255,255,.18)_50%,transparent_55%,transparent_100%)]" />
          <div className="relative flex min-h-[440px] flex-col justify-between rounded-[1.5rem] border border-white/10 p-6 text-white md:p-8">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/70">
              <span>Mode system</span>
              <span>{isChaos ? 'Unstable' : 'Stable'}</span>
            </div>
            <motion.div
              animate={
                isChaos
                  ? { rotate: [0, -1.5, 1, -0.8, 0], scale: [1, 1.02, 0.99, 1.01, 1], x: [0, 2, -3, 1, 0] }
                  : { rotate: 0, scale: 1, x: 0 }
              }
              transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
              className="grid gap-4"
            >
              <p className="section-label text-white/70">Signal rendering</p>
              <p className="display-font glitch-text text-3xl font-semibold leading-tight md:text-5xl" data-text="Calm is clarity. Chaos is controlled friction.">
                Calm is clarity. Chaos is controlled friction.
              </p>
            </motion.div>
            <div className="grid grid-cols-3 gap-3 text-sm">
              {['Strategy', 'Motion', 'System'].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.25em] text-white/60">{item}</p>
                  <p className="mt-3 font-semibold">{item === 'Motion' ? 'Framer Motion' : item === 'System' ? 'ModeContext' : 'Creative direction'}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero