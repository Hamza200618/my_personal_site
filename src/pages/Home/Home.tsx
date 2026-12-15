import { Seo } from '@/components/common/Seo';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Hero } from '@/components/sections/hero/Hero';
import { TrustIndicators } from '@/components/sections/TrustIndicators';
import { Services } from '@/components/sections/services/Services';
import { About } from '@/components/sections/about/About';
import { HomePortfolioPreview } from '@/components/sections/products/HomePortfolioPreview';
import { TechStack } from '@/components/sections/tech/TechStack';
import { Profile } from '@/components/sections/profile/Profile';

/**
 * Home — landing page.
 * Hero → Trust Indicators → Services → About → Portfolio Preview → Tech Stack → Profile.
 */
export function Home() {
  return (
    <PageWrapper>
      <Seo
        title="Home"
        description="I design and build intelligent full-stack applications that combine AI, machine learning, and modern cloud infrastructure — turning ambitious ideas into products people actually use."
        path="/"
      />
      <Hero />
      <TrustIndicators />
      <Services />
      <About />
      <HomePortfolioPreview />
      <TechStack />
      <Profile />
    </PageWrapper>
  );
}