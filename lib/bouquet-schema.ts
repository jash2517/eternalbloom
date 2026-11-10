import { z } from 'zod';
import { cardThemes, flowers, wrappingOptions, type FlowerId } from './botanical';

const flowerId = z.enum(flowers.map((flower) => flower.id) as [FlowerId, ...FlowerId[]]);
const wrappingId = z.enum(wrappingOptions.map((option) => option.id) as [string, ...string[]]);
const themeId = z.enum(cardThemes);

export const BouquetPayloadSchema = z.object({
  version: z.literal(1),
  wrapping: wrappingId,
  flowers: z.array(z.object({ id: flowerId, count: z.number().int().min(1).max(24) })).min(1).max(8),
  card: z.object({
    recipient: z.string().trim().max(40),
    sender: z.string().trim().max(40),
    message: z.string().trim().max(400),
    theme: themeId,
    date: z.string().max(32),
  }),
  seed: z.number().int().safe(),
  greenerySeed: z.number().int().safe().optional(),
}).strict().superRefine((payload, ctx) => {
  const ids = payload.flowers.map((flower) => flower.id);
  if (new Set(ids).size !== ids.length) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Flower selections must be unique.', path: ['flowers'] });
  }
  if (payload.flowers.reduce((sum, flower) => sum + flower.count, 0) > 24) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Bouquets are limited to 24 stems.', path: ['flowers'] });
  }
});

export type BouquetPayload = z.infer<typeof BouquetPayloadSchema>;
