import type { Metadata } from 'next';
import { OpenExperience } from '@/components/reveal/open-experience';
import { decodeBouquet } from '@/lib/bouquet-codec';

type OpenPageProps = { searchParams: { b?: string | string[] } };

export async function generateMetadata({ searchParams }: OpenPageProps): Promise<Metadata> {
  const encoded = typeof searchParams.b === 'string' ? searchParams.b : '';
  const payload = encoded ? decodeBouquet(encoded) : null;
  const title = payload?.card.recipient ? `A bouquet for ${payload.card.recipient}` : 'A bouquet for you';
  const image = encoded ? `/api/og?b=${encodeURIComponent(encoded)}` : '/api/og';
  return {
    title: `${title} — EternalBloom`,
    description: 'Open this EternalBloom arrangement to see its flowers, their botanical meanings, and a note.',
    openGraph: { title: 'A little garden from EternalBloom', description: 'Open the arrangement to explore the flowers and read the note.', type: 'website', images: [{ url: image, width: 1200, height: 630, alt: 'An EternalBloom flower arrangement' }] },
    twitter: { card: 'summary_large_image', title: 'A little garden from EternalBloom', images: [image] },
  };
}

export default function OpenPage({ searchParams }: OpenPageProps) {
  const encoded = typeof searchParams.b === 'string' ? searchParams.b : '';
  const payload = encoded ? decodeBouquet(encoded) : null;
  return <OpenExperience payload={payload} />;
}
