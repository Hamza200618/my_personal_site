import { motion } from 'framer-motion';

/**
 * HeroIllustration — editorial monochrome portrait framed inside a circular
 * dark charcoal spotlight, matching the reference layout.
 */
export function HeroIllustration() {
  return (
    <div className="relative mx-auto flex h-[310px] w-[310px] items-center justify-center sm:h-[390px] sm:w-[390px] lg:h-[440px] lg:w-[440px] xl:h-[480px] xl:w-[480px]">
      {/* Subtle warm ambient rim glow behind the portrait circle */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-full bg-gradient-to-tr from-primary/15 via-transparent to-accent/10 blur-3xl"
      />

      {/* Thin outer ring */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-white/[0.06]"
      />

      {/* Circular charcoal backdrop + seamlessly blended monochrome portrait */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative h-full w-full overflow-hidden rounded-full bg-gradient-to-b from-[#1F1F1F] via-[#191919] to-[#121212] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
      >
        {/* Soft studio spotlight behind head & shoulders */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.07)_0%,transparent_66%)]"
        />

        <img
          src="/personal/hamza-portrait.jpg"
          alt="Syed Hamza Kamal — AI & Full-Stack Developer"
          className="relative z-10 h-full w-full scale-[1.06] object-cover object-[50%_32%] grayscale contrast-[1.1] brightness-[1.05] mix-blend-lighten"
        />

        {/* Soft bottom vignette for seamless circular edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1/4 bg-gradient-to-t from-[#121212] via-[#121212]/40 to-transparent"
        />
      </motion.div>
    </div>
  );
}