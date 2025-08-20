import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceTypeAvgOrderByAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeAvgOrderByAggregateInput, Prisma.MaintenanceTypeAvgOrderByAggregateInput> = z.object({
  intervalValue: SortOrderSchema.optional()
}).strict();
export const MaintenanceTypeAvgOrderByAggregateInputObjectZodSchema = z.object({
  intervalValue: SortOrderSchema.optional()
}).strict();
