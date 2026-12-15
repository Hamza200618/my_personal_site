import { motion } from 'framer-motion';
import { Container } from '@/components/common/Container';
import { HeroBackground } from './HeroBackground';
import { HeroContent } from './HeroContent';
import { HeroIllustration } from './HeroIllustration';
import { ScrollIndicator } from './ScrollIndicator';

/**
 * Hero — the landing section of the home page.
 * Desktop: content left, illustration right.
 * Tablet/Mobile: stacked vertically, centered.
 * Includes animated background and a scroll indicator at the bottom.
 */
export function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col overflow-hidden md:min-h-[calc(100vh-5rem)]"
    >
      <HeroBackground />

      <Container className="relative z-10 flex flex-1 items-center">
        <div className="grid w-full grid-cols-1 items-center gap-10 py-10 md:py-14 lg:grid-cols-12 lg:gap-12">
          {/* Left — content */}
          <div className="lg:col-span-7">
            <HeroContent />
          </div>

          {/* Right — portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <HeroIllustration />
          </motion.div>
        </div>
      </Container>

      {/* Scroll indicator pinned to the bottom */}
      <div className="relative z-10 hidden justify-center pb-6 md:flex">
        <ScrollIndicator />
      </div>
    </section>
  );
}