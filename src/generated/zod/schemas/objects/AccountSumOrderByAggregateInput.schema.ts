import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const AccountSumOrderByAggregateInputObjectSchema: z.ZodType<Prisma.AccountSumOrderByAggregateInput, Prisma.AccountSumOrderByAggregateInput> = z.object({
  expires_at: SortOrderSchema.optional(),
  refresh_token_expires_in: SortOrderSchema.optional()
}).strict();
export const AccountSumOrderByAggregateInputObjectZodSchema = z.object({
  expires_at: SortOrderSchema.optional(),
  refresh_token_expires_in: SortOrderSchema.optional()
}).strict();
