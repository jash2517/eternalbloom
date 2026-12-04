import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export function LandingHero() {
  return (
    <section className="landing-hero" id="top" aria-labelledby="hero-title">
      <div className="hero-content">
        <h1 id="hero-title">
          <span>Flowers that keep</span>
          <span>on <em>blooming.</em></span>
        </h1>
        <p className="hero-description">
          A little garden for someone you love, wherever they are.
        </p>
        <a className="button button-primary hero-primary-action" href="#studio">
          Create your arrangement
          <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>

      <div className="hero-bouquet">
        <Image
          src="/images/decorative/gallery-bouquet.webp"
          alt="Fresh coral roses, blush peonies, tulips, daisies, lilies, orchids, camellias and lotus gathered in cotton paper with a terracotta ribbon"
          width={1536}
          height={1024}
          priority
          sizes="(max-width: 600px) 100vw, (max-width: 1200px) 94vw, 1180px"
          className="landing-hero-image"
        />
      </div>
    </section>
  );
}
