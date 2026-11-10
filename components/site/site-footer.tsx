import Link from 'next/link';
import Image from 'next/image';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link className="brand-lockup footer-brand" href="/" aria-label="EternalBloom home">
        <Image src="/images/flowers/rose.webp" width={30} height={30} alt="" />
        <span className="brand-name">EternalBloom</span>
      </Link>
      <p>Flowers that keep on blooming.</p>
      <a href="#top">Back to the garden ↑</a>
      <small>© {new Date().getFullYear()} ETERNALBLOOM</small>
    </footer>
  );
}
