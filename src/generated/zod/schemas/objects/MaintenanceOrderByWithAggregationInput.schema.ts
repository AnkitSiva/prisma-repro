import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { SortOrderInputObjectSchema } from './SortOrderInput.schema';
import { MaintenanceCountOrderByAggregateInputObjectSchema } from './MaintenanceCountOrderByAggregateInput.schema';
import { MaintenanceMaxOrderByAggregateInputObjectSchema } from './MaintenanceMaxOrderByAggregateInput.schema';
import { MaintenanceMinOrderByAggregateInputObjectSchema } from './MaintenanceMinOrderByAggregateInput.schema'

export const MaintenanceOrderByWithAggregationInputObjectSchema: z.ZodType<Prisma.MaintenanceOrderByWithAggregationInput, Prisma.MaintenanceOrderByWithAggregationInput> = z.object({
  id: SortOrderSchema.optional(),
  scheduledAt: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  completedAt: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  status: SortOrderSchema.optional(),
  notes: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  equipmentId: SortOrderSchema.optional(),
  maintenanceTypeId: SortOrderSchema.optional(),
  assignedToId: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  _count: z.lazy(() => MaintenanceCountOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => MaintenanceMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => MaintenanceMinOrderByAggregateInputObjectSchema).optional()
}).strict();
export const MaintenanceOrderByWithAggregationInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  scheduledAt: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  completedAt: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  status: SortOrderSchema.optional(),
  notes: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  equipmentId: SortOrderSchema.optional(),
  maintenanceTypeId: SortOrderSchema.optional(),
  assignedToId: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  _count: z.lazy(() => MaintenanceCountOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => MaintenanceMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => MaintenanceMinOrderByAggregateInputObjectSchema).optional()
}).strict();
