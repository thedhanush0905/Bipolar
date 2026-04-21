import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard.jsx'

function Projects({ copy }) {
  const navigate = useNavigate()

  return (
    <section id="case-studies" className="panel-line py-20 md:py-28">
      <div className="container-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-label mb-4">Case studies</p>
            <h2 className="display-font max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
              Proof that the system can stay sharp while the mood changes.
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-[var(--muted)]">
            These are the stories clients already trust Bipolar Factory to tell: civic systems, waste management tools, and industrial workflows.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mt-10 grid gap-6 lg:grid-cols-3"
        >
          {copy.projects.map((project) => (
            <ProjectCard key={project.slug} project={project} onClick={() => navigate(`/projects/${project.slug}`)} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Projects