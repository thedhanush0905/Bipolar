import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar.jsx'

function ProjectPage({ copy }) {
  const { slug } = useParams()
  const project = copy.projects.find((entry) => entry.slug === slug)

  if (!project) {
    return (
      <div className="container-shell py-24 text-[var(--text)]">
        <Navbar copy={copy} compact />
        <div className="glass-panel mt-20 rounded-[2rem] p-10">
          <p className="section-label mb-3">Project not found</p>
          <h1 className="display-font text-4xl font-semibold">This project does not exist.</h1>
          <Link to="/" className="mt-8 inline-flex rounded-full border border-[var(--border)] px-5 py-3">
            Return home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <motion.main
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="container-shell min-h-screen py-6 text-[var(--text)]"
    >
      <Navbar copy={copy} compact />
      <motion.section
        initial={{ y: 26, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-panel chaos-card mt-8 overflow-hidden rounded-[2rem]"
      >
        <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="p-8 md:p-12 lg:p-16">
            <p className="section-label">Case study / {project.category}</p>
            <h1 className="display-font mt-4 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
              {project.name}
            </h1>
            <p className="mt-2 text-sm uppercase tracking-[0.28em] text-[var(--muted)]">{project.client}</p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">{project.summary}</p>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <div className="mode-badge rounded-2xl px-4 py-4 text-sm leading-7">
                <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">Challenge</p>
                <p className="mt-2">{project.challenge}</p>
              </div>
              <div className="mode-badge rounded-2xl px-4 py-4 text-sm leading-7">
                <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">Approach</p>
                <p className="mt-2">{project.approach}</p>
              </div>
              <div className="mode-badge rounded-2xl px-4 py-4 text-sm leading-7">
                <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">Outcome</p>
                <p className="mt-2">{project.outcome}</p>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <span className="mode-badge px-4 py-2 text-sm">{project.metric}</span>
              {project.tags.map((tag) => (
                <span key={tag} className="mode-badge px-4 py-2 text-sm">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-12 flex gap-4">
              <Link
                to="/"
                className="rounded-full bg-[var(--accent-strong)] px-6 py-3 text-sm font-semibold text-white"
              >
                Close detail view
              </Link>
            </div>
          </div>
          <div className="relative min-h-[320px] overflow-hidden border-t border-[var(--border)] lg:border-l lg:border-t-0">
            <motion.img
              src={project.image}
              alt={project.name}
              className="absolute inset-0 h-full w-full object-cover"
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,5,8,0.2),rgba(10,5,8,0.78))]" />
            <div className="absolute inset-0 grid place-items-end p-8">
              <motion.div
                animate={{ rotate: [0, 2, -1.5, 0], scale: [1, 1.03, 0.99, 1] }}
                transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
                className="glass-panel max-w-xs rounded-[1.75rem] p-6 text-center backdrop-blur-xl"
              >
                <p className="section-label">Mode sensitive detail</p>
                <p className="display-font mt-4 text-2xl font-semibold chaos-burst">{project.metric}</p>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>
    </motion.main>
  )
}

export default ProjectPage