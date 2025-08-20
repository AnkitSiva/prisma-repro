import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { SortOrderInputObjectSchema } from './SortOrderInput.schema';
import { EquipmentOrderByWithRelationInputObjectSchema } from './EquipmentOrderByWithRelationInput.schema';
import { MaintenanceOrderByWithRelationInputObjectSchema } from './MaintenanceOrderByWithRelationInput.schema'

export const FileOrderByWithRelationInputObjectSchema: z.ZodType<Prisma.FileOrderByWithRelationInput, Prisma.FileOrderByWithRelationInput> = z.object({
  id: SortOrderSchema.optional(),
  filename: SortOrderSchema.optional(),
  originalName: SortOrderSchema.optional(),
  url: SortOrderSchema.optional(),
  type: SortOrderSchema.optional(),
  size: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  createdAt: SortOrderSchema.optional(),
  equipmentId: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  maintenanceId: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  equipment: z.lazy(() => EquipmentOrderByWithRelationInputObjectSchema).optional(),
  maintenance: z.lazy(() => MaintenanceOrderByWithRelationInputObjectSchema).optional()
}).strict();
export const FileOrderByWithRelationInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  filename: SortOrderSchema.optional(),
  originalName: SortOrderSchema.optional(),
  url: SortOrderSchema.optional(),
  type: SortOrderSchema.optional(),
  size: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  createdAt: SortOrderSchema.optional(),
  equipmentId: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  maintenanceId: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  equipment: z.lazy(() => EquipmentOrderByWithRelationInputObjectSchema).optional(),
  maintenance: z.lazy(() => MaintenanceOrderByWithRelationInputObjectSchema).optional()
}).strict();
