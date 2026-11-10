import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand-lockup" href="/" aria-label="EternalBloom home">
        <Image
          src="/images/flowers/rose.webp"
          width={38}
          height={38}
          alt=""
          priority
          className="brand-mark"
        />
        <span className="brand-name">EternalBloom</span>
      </Link>

      <nav className="primary-navigation" aria-label="Main navigation">
        <a href="#studio">Arrange</a>
        <a href="#flowers">Flowers</a>
        <a href="#how-it-works">How it works</a>
        <a className="navigation-cta" href="#studio">
          Start creating <ArrowRight size={15} aria-hidden="true" />
        </a>
      </nav>

      <a className="mobile-navigation-cta" href="#studio">Create</a>
    </header>
  );
}
