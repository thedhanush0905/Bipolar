import { motion } from 'framer-motion'

function Contact({ copy }) {
  return (
    <section id="contact" className="panel-line py-20 md:py-28">
      <div className="container-shell">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
          className="glass-panel overflow-hidden rounded-[2rem]"
        >
          <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 md:p-12 lg:p-16">
              <p className="section-label mb-4">Contact</p>
              <h2 className="display-font max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
                {copy.contact.headline}
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">{copy.contact.body}</p>
              <a
                href={`mailto:${copy.contact.email}`}
                className="mt-10 inline-flex rounded-full bg-[var(--accent-strong)] px-6 py-3 text-sm font-semibold text-white"
              >
                Start the conversation
              </a>
            </div>
            <div className="border-t border-[var(--border)] p-8 md:p-12 lg:border-l lg:border-t-0 lg:p-16">
              <p className="section-label">A final signal</p>
              <p className="display-font mt-6 text-3xl font-semibold chaos-burst md:text-5xl">{copy.contact.kicker}</p>
              <div className="mt-10 rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-strong)] p-6">
                <p className="text-sm uppercase tracking-[0.28em] text-[var(--muted)]">Direct line</p>
                <a href={`mailto:${copy.contact.email}`} className="mt-3 block text-2xl font-semibold md:text-3xl">
                  {copy.contact.email}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact