import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function resolveNavItem(label) {
  if (label === 'Products') {
    return { href: '#case-studies', external: false }
  }

  if (label === 'Technology Partnership') {
    return { href: '#partnership', external: false }
  }

  if (label === 'About') {
    return { href: '#about', external: false }
  }

  if (label === 'Careers') {
    return { href: 'https://bipolarfactory.zohorecruit.in/jobs/Careers', external: true }
  }

  return { href: '#case-studies', external: false }
}

function Navbar({ copy, compact = false }) {
  void compact

  const items = useMemo(
    () =>
      copy.nav.map((item) => ({
        label: item,
        ...resolveNavItem(item),
      })),
    [copy.nav],
  )

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="sticky top-0 z-40 pt-4"
    >
      <div className="container-shell glass-panel rounded-full px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="display-font text-lg font-semibold tracking-tight md:text-xl">
            bipolarfactory
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {items.map((item) => (
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-[var(--muted)] hover:text-[var(--text)]"
                >
                  {item.label}
                </a>
              ) : (
                <a key={item.label} href={item.href} className="text-sm text-[var(--muted)] hover:text-[var(--text)]">
                  {item.label}
                </a>
              )
            ))}
          </nav>
          <a
            href="#contact"
            className="inline-flex rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white"
          >
            Contact Us
          </a>
        </div>
      </div>
    </motion.header>
  )
}

export default Navbar