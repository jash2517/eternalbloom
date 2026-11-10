import Image from 'next/image';
import { ArrowRight, MoveDown } from 'lucide-react';

export function LandingHero() {
  return (
    <section className="landing-hero" id="top" aria-labelledby="hero-title">
      <Image
        src="/images/decorative/flower-market-hero.webp"
        alt="An illustrated flower market with a mixed bouquet wrapped in pale paper and an amber ribbon"
        fill
        priority
        sizes="100vw"
        className="landing-hero-image"
      />

      <div className="hero-content">
        <span className="hero-kicker">
          <i aria-hidden="true" />
          A GARDEN MADE TO BE SHARED
        </span>
        <h1 id="hero-title">
          Flowers that<br />
          keep on <span>blooming.</span>
        </h1>
        <p className="hero-description">
          A little garden for someone you love, wherever they are.
        </p>
        <a className="button button-primary hero-primary-action" href="#studio">
          Create your arrangement
          <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>

      <a className="hero-scroll-cue" href="#how-it-works">
        Discover how it works
        <MoveDown size={15} aria-hidden="true" />
      </a>
    </section>
  );
}
