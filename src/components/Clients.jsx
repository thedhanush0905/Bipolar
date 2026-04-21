import { motion } from 'framer-motion'

function Clients({ copy }) {
  return (
    <section id="clients" className="panel-line py-20 md:py-28">
      <div className="container-shell">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-label mb-4">Partners</p>
            <h2 className="display-font max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
              We have partnered with
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-[var(--muted)]">
            Public institutions and growth-stage businesses trust us to deliver dependable software systems.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {copy.clients.map((client, index) => (
            <motion.div
              key={client.name}
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.18 }}
              className="glass-panel chaos-card flex min-h-[92px] items-center justify-between rounded-[1.5rem] px-6 py-4"
            >
              <span className="w-10 shrink-0 text-left text-lg font-medium leading-none tracking-[0.28em] text-[var(--muted)]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="flex min-w-0 flex-1 items-center justify-end gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/90 p-1.5 shadow-sm shadow-black/10">
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    loading="lazy"
                    className="h-8 w-8 object-contain"
                  />
                </span>
                <span className="display-font text-right text-lg font-semibold leading-none sm:text-xl">{client.name}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Clients