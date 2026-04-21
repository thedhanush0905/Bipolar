import { motion } from 'framer-motion'
import { useMode } from '../context/ModeContext.jsx'
import { revealUp, staggerGroup } from '../animations/motionVariants.js'

function About({ copy }) {
  const { isChaos } = useMode()

  return (
    <section id="about" className="panel-line relative py-20 md:py-28">
      <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div variants={staggerGroup} initial="initial" whileInView="animate" viewport={{ once: true, amount: 0.35 }}>
          <p className="section-label mb-4">About</p>
          <h2 className="display-font max-w-lg text-4xl font-semibold tracking-tight md:text-6xl">
            Built to feel stable, but never static.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted)]">{copy.about.intro}</p>
          <ul className="mt-8 grid gap-3">
            {copy.about.details.map((detail) => (
              <li key={detail} className="glass-panel rounded-2xl px-4 py-4 text-sm leading-7 text-[var(--text)]">
                {detail}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          variants={revealUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, amount: 0.3 }}
          className="glass-panel relative overflow-hidden rounded-[2rem] p-6 md:p-8"
        >
          <div className="absolute inset-0 bg-[linear-gradient(160deg,color-mix(in_srgb,var(--accent)_18%,transparent),transparent_45%,color-mix(in_srgb,var(--accent-strong)_20%,transparent)),radial-gradient(circle_at_20%_20%,color-mix(in_srgb,var(--accent)_16%,transparent),transparent_28%)] opacity-80" />
          <div className="relative grid min-h-[420px] content-between gap-8">
            <div className="flex flex-wrap gap-3">
              {copy.about.chaosLines.map((line, index) => (
                <motion.span
                  key={line}
                  animate={isChaos ? { x: [0, index % 2 === 0 ? 8 : -8, 0], rotate: [0, -1, 1, 0] } : { x: 0, rotate: 0 }}
                  transition={{ duration: 4 + index, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
                  className="mode-badge px-4 py-2 text-sm uppercase tracking-[0.28em]"
                >
                  {line}
                </motion.span>
              ))}
            </div>
            <div>
              <p className="section-label mb-3">Chaos panel</p>
              <motion.p
                animate={isChaos ? { y: [0, -4, 0], skewX: [0, -2, 2, 0] } : { y: 0, skewX: 0 }}
                transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
                className="display-font glitch-text max-w-xl text-3xl font-semibold leading-tight md:text-5xl"
                data-text="Controlled distortion. Visible intent. A factory that knows when to hold still and when to move."
              >
                Controlled distortion. Visible intent. A factory that knows when to hold still and when to move.
              </motion.p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About