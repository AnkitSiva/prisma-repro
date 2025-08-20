import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceProtocolAvgOrderByAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolAvgOrderByAggregateInput, Prisma.MaintenanceProtocolAvgOrderByAggregateInput> = z.object({
  revision: SortOrderSchema.optional()
}).strict();
export const MaintenanceProtocolAvgOrderByAggregateInputObjectZodSchema = z.object({
  revision: SortOrderSchema.optional()
}).strict();
