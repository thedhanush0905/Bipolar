import { motion } from 'framer-motion'

function ServicesSection({ copy }) {
  return (
    <section id="partnership" className="panel-line py-20 md:py-28">
      <div className="container-shell">
        <p className="section-label mb-4">Technology partnership</p>
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.15fr]">
          <div className="glass-panel chaos-card rounded-[1.75rem] p-6 md:p-8">
            <ul className="grid gap-4">
              {copy.partnership.points.map((point) => (
                <li key={point} className="mode-badge px-4 py-3 text-lg font-semibold">
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-panel chaos-card rounded-[1.75rem] p-6 md:p-8">
            <h2 className="display-font max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
              Technology Partnership Program
            </h2>
            <p className="mt-6 text-lg leading-8 text-[var(--muted)]">{copy.partnership.paragraphOne}</p>
            <p className="mt-6 text-lg leading-8 text-[var(--muted)]">{copy.partnership.paragraphTwo}</p>
            <a
              href="#contact"
              className="mt-8 inline-flex rounded-full bg-[var(--accent-strong)] px-6 py-3 text-sm font-semibold text-white"
            >
              {copy.partnership.cta}
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="glass-panel chaos-card rounded-[1.75rem] p-6 md:p-8">
            <p className="section-label mb-4">Our offerings</p>
            <div className="grid gap-3">
              {copy.offerings.map((item, index) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="mode-badge rounded-2xl px-4 py-4"
                >
                  <p className="display-font text-2xl font-semibold capitalize">{item.title}</p>
                  <p className="mt-3 text-base leading-7 text-[var(--muted)]">{item.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
          <div className="glass-panel chaos-card rounded-[1.75rem] p-6 md:p-8">
            <h3 className="display-font text-4xl font-semibold tracking-tight md:text-5xl">Our Offerings</h3>
            <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
              Consulting, transformation, product engineering, and research support designed to move from idea to execution with confidence.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default ServicesSection