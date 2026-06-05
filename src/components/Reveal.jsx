import { motion } from 'framer-motion'

// Lightweight scroll-reveal wrapper. Respects prefers-reduced-motion via framer.
export default function Reveal({ children, delay = 0, y = 28, className = '', as = 'div', once = true }) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}
