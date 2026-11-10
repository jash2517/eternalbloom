import { ImageResponse } from 'next/og';
import { decodeBouquet } from '@/lib/bouquet-codec';

export const runtime = 'edge';

const imageSize = {
  width: 1200,
  height: 630,
};

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const bouquetToken = requestUrl.searchParams.get('b') || '';
  const bouquet = decodeBouquet(bouquetToken);
  const flowerCount = bouquet?.flowers.reduce((total, flower) => total + flower.count, 0) || 0;
  const recipientName = bouquet?.card.recipient.trim();

  return new ImageResponse(
    (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#b9dff3',
          color: '#173653',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <img
          src={`${requestUrl.origin}/images/decorative/flower-market-hero.webp`}
          width="1200"
          height="630"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: '0 auto 0 0',
            width: '590px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '58px 64px',
            backgroundColor: 'rgba(233, 246, 251, 0.94)',
          }}
        >
          <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: 4, color: '#96331f' }}>
            ETERNALBLOOM
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 24, fontSize: 59, fontWeight: 700, lineHeight: 1.03, letterSpacing: -2 }}>
            <span>Flowers that</span>
            <span style={{ color: '#bd432b' }}>keep on blooming.</span>
          </div>
          <p style={{ marginTop: 24, fontSize: 20, lineHeight: 1.4, color: '#345570' }}>
            {recipientName ? `A little garden for ${recipientName}.` : 'A little garden, gathered just for you.'}
          </p>
          <span style={{ marginTop: 20, fontSize: 14, fontWeight: 700, letterSpacing: 1, color: '#345570' }}>
            {flowerCount} {flowerCount === 1 ? 'FLOWER' : 'FLOWERS'} · ETERNALBLOOM.LOVE
          </span>
        </div>
      </div>
    ),
    {
      ...imageSize,
      headers: {
        'Cache-Control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800',
      },
    },
  );
}

