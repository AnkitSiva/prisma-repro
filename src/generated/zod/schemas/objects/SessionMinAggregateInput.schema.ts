import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const SessionMinAggregateInputObjectSchema: z.ZodType<Prisma.SessionMinAggregateInputType, Prisma.SessionMinAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  sessionToken: z.literal(true).optional(),
  userId: z.literal(true).optional(),
  expires: z.literal(true).optional()
}).strict();
export const SessionMinAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  sessionToken: z.literal(true).optional(),
  userId: z.literal(true).optional(),
  expires: z.literal(true).optional()
}).strict();
