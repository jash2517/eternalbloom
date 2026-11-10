import type { Metadata } from 'next';
import { FlowerLibrary } from '@/components/site/flower-library';
import { HowItWorks } from '@/components/site/how-it-works';
import { LandingHero } from '@/components/site/landing-hero';
import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { Studio } from '@/components/studio/studio';

export const metadata: Metadata = {
  title: 'EternalBloom — flowers that keep on blooming',
  description: 'Make an illustrated digital flower arrangement, add a note, and share it with someone anywhere.',
};

export default function HomePage() {
  return (
    <main className="home-page">
      <SiteHeader />
      <LandingHero />
      <HowItWorks />
      <FlowerLibrary />
      <Studio />
      <SiteFooter />
    </main>
  );
}
