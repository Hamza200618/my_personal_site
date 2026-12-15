import { motion } from 'framer-motion';
import { Github, Globe, Linkedin, Mail } from 'lucide-react';
import {
  HERO_DESCRIPTION,
  HERO_GREETING,
  HERO_NAME,
  HERO_ROLE_TITLE,
  HERO_STATS,
} from '@/constants/hero';
import { SOCIAL_LINKS } from '@/constants';
import { HeroButtons } from './HeroButtons';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

const socialIconMap = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
} as const;

/**
 * HeroContent — left column of the hero.
 * Follows the editorial reference layout: greeting, name, orange display role,
 * circular social icons, primary CTA buttons, and 3-column experience stats bar.
 */
export function HeroContent() {
  return (
    <div className="flex flex-col items-center gap-5 text-center lg:items-start lg:text-left">
      {/* Greeting + Name */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible" className="space-y-1">
        <p className="text-base font-medium text-[#7A7A7A] sm:text-lg">{HERO_GREETING}</p>
        <p className="text-xl font-semibold tracking-tight text-[#A8A8A8] sm:text-2xl">{HERO_NAME}</p>
      </motion.div>

      {/* Bold Orange Role Title */}
      <motion.h1
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.12 }}
        className="bg-gradient-to-r from-[#FA6E00] via-[#FD6F00] to-[#FF922B] bg-clip-text text-4xl font-extrabold leading-[1.08] tracking-tight text-transparent sm:text-5xl xl:text-[3.5rem]"
      >
        {HERO_ROLE_TITLE}
      </motion.h1>

      {/* Concise description */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.22 }}
        className="max-w-lg text-sm leading-relaxed text-text-muted sm:text-base"
      >
        {HERO_DESCRIPTION}
      </motion.p>

      {/* Circular social links */}
      <motion.ul
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.3 }}
        className="flex items-center gap-3.5 py-1"
        aria-label="Social links"
      >
        {SOCIAL_LINKS.map((social) => {
          const Icon = socialIconMap[social.icon];
          return (
            <li key={social.label}>
              <a
                href={social.href}
                target={social.icon === 'email' ? undefined : '_blank'}
                rel={social.icon === 'email' ? undefined : 'noopener noreferrer'}
                aria-label={social.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.02] text-[#B8B8B8] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          );
        })}
        <li>
          <a
            href="https://nexusai-company-portfolio-pjns.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="NexusAI Company Portfolio"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.02] text-[#B8B8B8] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
          </a>
        </li>
      </motion.ul>

      {/* CTA buttons */}
      <HeroButtons />

      {/* 3-column stats bar */}
      <motion.dl
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.45 }}
        className="mt-4 grid w-full max-w-lg grid-cols-3 divide-x divide-white/10 rounded-xl border border-white/[0.06] bg-[#1B1B1B]/95 px-2 py-4 shadow-card"
      >
        {HERO_STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center px-3 py-1 text-center lg:items-start lg:px-5 lg:text-left">
            <dt className="order-2 mt-1 text-xs font-medium text-text-secondary sm:text-sm">
              {stat.label}
            </dt>
            <dd className="order-1 text-xl font-bold tracking-tight text-primary sm:text-2xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </motion.dl>
    </div>
  );
}