export const pageFade = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -18 },
}

export const revealUp = {
  initial: { opacity: 0, y: 28, filter: 'blur(8px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

export const staggerGroup = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
}

export const cardLift = {
  rest: { y: 0, rotate: 0, scale: 1 },
  hover: { y: -10, rotate: -1.5, scale: 1.02 },
}

export const chaosFloat = {
  rest: { x: 0, y: 0, rotate: 0 },
  hover: {
    x: [0, -3, 4, -2, 0],
    y: [0, 2, -3, 3, 0],
    rotate: [0, 1.2, -1.8, 0.8, 0],
    transition: { duration: 0.4 },
  },
}

export const glitchShift = {
  rest: { x: 0, skewX: 0, filter: 'saturate(1)' },
  chaos: {
    x: [0, -1, 2, -2, 0],
    skewX: [0, 1.5, -1, 0.5, 0],
    filter: ['saturate(1.1)', 'saturate(1.5)', 'saturate(1.2)'],
    transition: { duration: 0.55, repeat: Number.POSITIVE_INFINITY, repeatType: 'mirror' },
  },
}

export const modalMotion = {
  initial: { opacity: 0, scale: 0.92, y: 24 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.96, y: 16 },
}