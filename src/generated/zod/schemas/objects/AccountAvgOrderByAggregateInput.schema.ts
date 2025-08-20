import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const AccountAvgOrderByAggregateInputObjectSchema: z.ZodType<Prisma.AccountAvgOrderByAggregateInput, Prisma.AccountAvgOrderByAggregateInput> = z.object({
  expires_at: SortOrderSchema.optional(),
  refresh_token_expires_in: SortOrderSchema.optional()
}).strict();
export const AccountAvgOrderByAggregateInputObjectZodSchema = z.object({
  expires_at: SortOrderSchema.optional(),
  refresh_token_expires_in: SortOrderSchema.optional()
}).strict();
