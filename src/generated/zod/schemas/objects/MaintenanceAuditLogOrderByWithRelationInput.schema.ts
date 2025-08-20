import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { SortOrderInputObjectSchema } from './SortOrderInput.schema';
import { MaintenanceOrderByWithRelationInputObjectSchema } from './MaintenanceOrderByWithRelationInput.schema';
import { UserOrderByWithRelationInputObjectSchema } from './UserOrderByWithRelationInput.schema'

export const MaintenanceAuditLogOrderByWithRelationInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogOrderByWithRelationInput, Prisma.MaintenanceAuditLogOrderByWithRelationInput> = z.object({
  id: SortOrderSchema.optional(),
  action: SortOrderSchema.optional(),
  oldValue: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  newValue: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  description: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  createdAt: SortOrderSchema.optional(),
  maintenanceId: SortOrderSchema.optional(),
  userId: SortOrderSchema.optional(),
  maintenance: z.lazy(() => MaintenanceOrderByWithRelationInputObjectSchema).optional(),
  user: z.lazy(() => UserOrderByWithRelationInputObjectSchema).optional()
}).strict();
export const MaintenanceAuditLogOrderByWithRelationInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  action: SortOrderSchema.optional(),
  oldValue: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  newValue: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  description: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  createdAt: SortOrderSchema.optional(),
  maintenanceId: SortOrderSchema.optional(),
  userId: SortOrderSchema.optional(),
  maintenance: z.lazy(() => MaintenanceOrderByWithRelationInputObjectSchema).optional(),
  user: z.lazy(() => UserOrderByWithRelationInputObjectSchema).optional()
}).strict();
