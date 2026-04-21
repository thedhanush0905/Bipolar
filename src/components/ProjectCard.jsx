import { motion } from 'framer-motion'
import { useMode } from '../context/ModeContext.jsx'
import { cardLift, chaosFloat } from '../animations/motionVariants.js'

function ProjectCard({ project, onClick }) {
  const { isChaos } = useMode()

  return (
    <motion.button
      type="button"
      onClick={onClick}
      variants={cardLift}
      initial="rest"
      whileHover="hover"
      animate="rest"
      className="group glass-panel chaos-card flex h-full flex-col overflow-hidden rounded-[1.75rem] text-left"
    >
      <div className="relative min-h-[280px] overflow-hidden border-b border-[var(--border)] bg-[linear-gradient(140deg,color-mix(in_srgb,var(--hero-a)_88%,transparent),color-mix(in_srgb,var(--hero-b)_88%,transparent),color-mix(in_srgb,var(--hero-c)_72%,transparent))] p-5">
        <motion.img
          src={project.image}
          alt={project.name}
          className="absolute inset-0 h-full w-full object-cover"
          animate={isChaos ? { scale: [1, 1.04, 1], filter: ['saturate(1)', 'saturate(1.25)', 'saturate(1.05)'] } : { scale: 1, filter: 'saturate(1)' }}
          transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,5,8,0.08),rgba(10,5,8,0.55))]" />
        <motion.div
          variants={chaosFloat}
          animate={isChaos ? 'hover' : 'rest'}
          className="absolute inset-4 rounded-[1.4rem] border border-white/15 bg-black/10 backdrop-blur-sm"
        />
        <div className="relative flex h-full flex-col justify-between text-white">
          <span className="section-label text-white/70">{project.category}</span>
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.28em] text-white/65">{project.client}</p>
            <p className="display-font max-w-[16rem] text-3xl font-semibold leading-tight chaos-burst md:text-4xl">
              {project.name}
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="section-label mb-3">Selected work</p>
          <p className="text-lg leading-8 text-[var(--muted)]">{project.summary}</p>
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4 text-sm font-semibold">
          <span>{project.metric}</span>
          <span className="text-[var(--accent)]">Open case study →</span>
        </div>
      </div>
    </motion.button>
  )
}

export default ProjectCard