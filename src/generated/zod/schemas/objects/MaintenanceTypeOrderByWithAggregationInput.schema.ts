import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { SortOrderInputObjectSchema } from './SortOrderInput.schema';
import { MaintenanceTypeCountOrderByAggregateInputObjectSchema } from './MaintenanceTypeCountOrderByAggregateInput.schema';
import { MaintenanceTypeAvgOrderByAggregateInputObjectSchema } from './MaintenanceTypeAvgOrderByAggregateInput.schema';
import { MaintenanceTypeMaxOrderByAggregateInputObjectSchema } from './MaintenanceTypeMaxOrderByAggregateInput.schema';
import { MaintenanceTypeMinOrderByAggregateInputObjectSchema } from './MaintenanceTypeMinOrderByAggregateInput.schema';
import { MaintenanceTypeSumOrderByAggregateInputObjectSchema } from './MaintenanceTypeSumOrderByAggregateInput.schema'

export const MaintenanceTypeOrderByWithAggregationInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeOrderByWithAggregationInput, Prisma.MaintenanceTypeOrderByWithAggregationInput> = z.object({
  id: SortOrderSchema.optional(),
  name: SortOrderSchema.optional(),
  description: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  intervalType: SortOrderSchema.optional(),
  intervalValue: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  equipmentId: SortOrderSchema.optional(),
  _count: z.lazy(() => MaintenanceTypeCountOrderByAggregateInputObjectSchema).optional(),
  _avg: z.lazy(() => MaintenanceTypeAvgOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => MaintenanceTypeMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => MaintenanceTypeMinOrderByAggregateInputObjectSchema).optional(),
  _sum: z.lazy(() => MaintenanceTypeSumOrderByAggregateInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeOrderByWithAggregationInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  name: SortOrderSchema.optional(),
  description: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  intervalType: SortOrderSchema.optional(),
  intervalValue: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  equipmentId: SortOrderSchema.optional(),
  _count: z.lazy(() => MaintenanceTypeCountOrderByAggregateInputObjectSchema).optional(),
  _avg: z.lazy(() => MaintenanceTypeAvgOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => MaintenanceTypeMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => MaintenanceTypeMinOrderByAggregateInputObjectSchema).optional(),
  _sum: z.lazy(() => MaintenanceTypeSumOrderByAggregateInputObjectSchema).optional()
}).strict();
