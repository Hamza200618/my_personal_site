import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { RESUME_INFO } from '@/data/contact';

const containerVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.08,
      ease: 'easeOut' as const,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

/**
 * HeroButtons — primary CTA pair ("Hire Me" + "Download CV") plus quick portfolio link.
 */
export function HeroButtons() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-wrap items-center justify-center gap-3.5 lg:justify-start"
    >
      <motion.div variants={itemVariants}>
        <Link to="/contact" aria-label="Hire me">
          <Button
            variant="primary"
            size="lg"
            className="rounded-lg bg-primary px-8 font-semibold text-white shadow-[0_8px_24px_rgba(253,111,0,0.28)] hover:bg-[#e46400]"
          >
            Hire Me
          </Button>
        </Link>
      </motion.div>

      <motion.div variants={itemVariants}>
        <a href={RESUME_INFO.url} download={RESUME_INFO.fileName} aria-label="Download CV">
          <Button
            variant="secondary"
            size="lg"
            className="rounded-lg border border-white/25 bg-transparent px-7 font-semibold text-text-secondary hover:border-primary/70 hover:bg-white/[0.04] hover:text-text-primary"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download CV
          </Button>
        </a>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Link
          to="/products"
          aria-label="Explore my portfolio"
          className="group inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-text-muted transition-colors hover:text-primary"
        >
          View Projects
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </motion.div>
    </motion.div>
  );
}