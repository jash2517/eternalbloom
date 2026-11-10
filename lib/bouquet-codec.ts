import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from 'lz-string';
import { BouquetPayloadSchema, type BouquetPayload } from './bouquet-schema';

export const MAX_SHARED_PAYLOAD_LENGTH = 1800;

export function encodeBouquet(payload: BouquetPayload): string {
  const validated = BouquetPayloadSchema.parse(payload);
  return compressToEncodedURIComponent(JSON.stringify(validated));
}

export function decodeBouquet(encoded: string): BouquetPayload | null {
  if (!encoded || encoded.length > MAX_SHARED_PAYLOAD_LENGTH) return null;
  try {
    const decompressed = decompressFromEncodedURIComponent(encoded);
    if (!decompressed) return null;
    const result = BouquetPayloadSchema.safeParse(JSON.parse(decompressed));
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}
