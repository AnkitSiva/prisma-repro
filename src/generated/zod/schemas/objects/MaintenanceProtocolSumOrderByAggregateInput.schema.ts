import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceProtocolSumOrderByAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolSumOrderByAggregateInput, Prisma.MaintenanceProtocolSumOrderByAggregateInput> = z.object({
  revision: SortOrderSchema.optional()
}).strict();
export const MaintenanceProtocolSumOrderByAggregateInputObjectZodSchema = z.object({
  revision: SortOrderSchema.optional()
}).strict();
