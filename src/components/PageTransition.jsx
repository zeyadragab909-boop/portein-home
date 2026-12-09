import { motion } from 'framer-motion'

const variants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.3, ease: [0.7, 0, 0.84, 0] } },
}

const overlayVariants = {
  initial: { scaleY: 1 },
  animate: { scaleY: 0, transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1], delay: 0.05 } },
  exit: { scaleY: 0 },
}

export default function PageTransition({ children }) {
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={variants}>
      <motion.div
        variants={overlayVariants}
        style={{ transformOrigin: 'bottom' }}
        className="pointer-events-none fixed inset-0 z-[70] bg-[var(--color-ink)]"
      />
      <motion.div
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0, transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1], delay: 0.15 } }}
        style={{ transformOrigin: 'right' }}
        className="pointer-events-none fixed inset-0 z-[71] bg-[var(--color-lime)]"
      />
      {children}
    </motion.div>
  )
}
