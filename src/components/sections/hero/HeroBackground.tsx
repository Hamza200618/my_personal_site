import { motion } from 'framer-motion';

/**
 * HeroBackground — matte charcoal background with subtle warm orange ambient glow.
 * Mirrors the editorial reference aesthetic: clean, warm, and focused.
 */
export function HeroBackground() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {/* Matte charcoal base */}
      <div className="absolute inset-0 bg-[#121212]" />

      {/* Warm subtle orange aura behind hero headline */}
      <motion.div
        className="absolute left-[4%] top-[14%] h-[420px] w-[520px] rounded-full bg-primary/[0.08] blur-[140px]"
        animate={{
          opacity: [0.7, 1, 0.7],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Secondary warm spotlight behind portrait */}
      <div className="absolute right-[8%] top-[18%] h-[460px] w-[460px] rounded-full bg-primary/[0.05] blur-[150px]" />

      {/* Subtle radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.45)_100%)]" />
    </div>
  );
}