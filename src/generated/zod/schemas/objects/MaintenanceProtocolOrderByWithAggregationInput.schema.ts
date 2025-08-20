import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { SortOrderInputObjectSchema } from './SortOrderInput.schema';
import { MaintenanceProtocolCountOrderByAggregateInputObjectSchema } from './MaintenanceProtocolCountOrderByAggregateInput.schema';
import { MaintenanceProtocolAvgOrderByAggregateInputObjectSchema } from './MaintenanceProtocolAvgOrderByAggregateInput.schema';
import { MaintenanceProtocolMaxOrderByAggregateInputObjectSchema } from './MaintenanceProtocolMaxOrderByAggregateInput.schema';
import { MaintenanceProtocolMinOrderByAggregateInputObjectSchema } from './MaintenanceProtocolMinOrderByAggregateInput.schema';
import { MaintenanceProtocolSumOrderByAggregateInputObjectSchema } from './MaintenanceProtocolSumOrderByAggregateInput.schema'

export const MaintenanceProtocolOrderByWithAggregationInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolOrderByWithAggregationInput, Prisma.MaintenanceProtocolOrderByWithAggregationInput> = z.object({
  id: SortOrderSchema.optional(),
  revision: SortOrderSchema.optional(),
  signatureUrl: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  signedAt: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  signedBy: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  completedAt: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  maintenanceId: SortOrderSchema.optional(),
  createdById: SortOrderSchema.optional(),
  _count: z.lazy(() => MaintenanceProtocolCountOrderByAggregateInputObjectSchema).optional(),
  _avg: z.lazy(() => MaintenanceProtocolAvgOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => MaintenanceProtocolMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => MaintenanceProtocolMinOrderByAggregateInputObjectSchema).optional(),
  _sum: z.lazy(() => MaintenanceProtocolSumOrderByAggregateInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolOrderByWithAggregationInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  revision: SortOrderSchema.optional(),
  signatureUrl: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  signedAt: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  signedBy: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  completedAt: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  maintenanceId: SortOrderSchema.optional(),
  createdById: SortOrderSchema.optional(),
  _count: z.lazy(() => MaintenanceProtocolCountOrderByAggregateInputObjectSchema).optional(),
  _avg: z.lazy(() => MaintenanceProtocolAvgOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => MaintenanceProtocolMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => MaintenanceProtocolMinOrderByAggregateInputObjectSchema).optional(),
  _sum: z.lazy(() => MaintenanceProtocolSumOrderByAggregateInputObjectSchema).optional()
}).strict();
