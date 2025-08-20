import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const AccountAvgAggregateInputObjectSchema: z.ZodType<Prisma.AccountAvgAggregateInputType, Prisma.AccountAvgAggregateInputType> = z.object({
  expires_at: z.literal(true).optional(),
  refresh_token_expires_in: z.literal(true).optional()
}).strict();
export const AccountAvgAggregateInputObjectZodSchema = z.object({
  expires_at: z.literal(true).optional(),
  refresh_token_expires_in: z.literal(true).optional()
}).strict();
