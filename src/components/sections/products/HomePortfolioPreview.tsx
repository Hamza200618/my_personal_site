import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, Sparkles } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { Section } from '@/components/layout/Section';
import { SectionTitle } from '@/components/common/SectionTitle';
import { Button } from '@/components/common/Button';
import { PRODUCTS } from '@/data/products';
import { TechnologyBadges } from './TechnologyBadges';

/**
 * HomePortfolioPreview — highlights flagship shipped AI systems (SupportNova AI & ExamMate AI)
 * directly on the home page, with a link to the full filterable portfolio.
 */
export function HomePortfolioPreview() {
  const featured = PRODUCTS.slice(0, 2);

  return (
    <Section id="portfolio" aria-label="Featured portfolio projects" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute right-0 top-1/4 h-[380px] w-[460px] rounded-full bg-primary/[0.06] blur-[130px]" />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <SectionTitle
            title="Portfolio"
            subtitle="Production AI systems and full-stack platforms engineered for real-world reliability."
            align="center"
          />
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {featured.map((product, index) => (
            <motion.article
              key={product.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-[#181818]/90 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-[#121212]">
                <img
                  src={product.image}
                  alt={`${product.title} preview`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-[#121212]/85 px-3 py-1 text-xs font-semibold text-primary backdrop-blur-sm">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Production
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
                <div>
                  <h3 className="text-xl font-bold text-text-primary">{product.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{product.summary}</p>
                </div>

                {product.aiCapabilities && product.aiCapabilities.length > 0 && (
                  <ul className="space-y-1.5 rounded-xl border border-border bg-white/[0.02] p-4">
                    {product.aiCapabilities.slice(0, 4).map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <TechnologyBadges technologies={product.technologies.slice(0, 7)} />

                <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
                  {product.links.map((link) => {
                    const isInternal = link.href.startsWith('/');
                    if (isInternal) {
                      return (
                        <Link
                          key={link.label}
                          to={link.href}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white shadow-glow transition-colors hover:bg-[#e46400]"
                        >
                          {link.label}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      );
                    }
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          link.type === 'demo'
                            ? 'inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white shadow-glow transition-colors hover:bg-[#e46400]'
                            : 'inline-flex items-center gap-1.5 rounded-lg border border-border bg-white/[0.03] px-4 py-2 text-xs font-medium text-text-secondary transition-colors hover:border-primary/40 hover:text-text-primary'
                        }
                      >
                        {link.type === 'github' ? (
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {link.label}
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link to="/products">
            <Button variant="outline" size="lg" className="group border-primary/50 text-primary hover:bg-primary/10">
              View All Projects &amp; Case Studies
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </Container>
    </Section>
  );
}
