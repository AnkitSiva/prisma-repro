import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceTypeSumOrderByAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeSumOrderByAggregateInput, Prisma.MaintenanceTypeSumOrderByAggregateInput> = z.object({
  intervalValue: SortOrderSchema.optional()
}).strict();
export const MaintenanceTypeSumOrderByAggregateInputObjectZodSchema = z.object({
  intervalValue: SortOrderSchema.optional()
}).strict();
