import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { SortOrderInputObjectSchema } from './SortOrderInput.schema';
import { EquipmentOrderByWithRelationInputObjectSchema } from './EquipmentOrderByWithRelationInput.schema';
import { MaintenanceQuestionOrderByRelationAggregateInputObjectSchema } from './MaintenanceQuestionOrderByRelationAggregateInput.schema';
import { MaintenanceOrderByRelationAggregateInputObjectSchema } from './MaintenanceOrderByRelationAggregateInput.schema'

export const MaintenanceTypeOrderByWithRelationInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeOrderByWithRelationInput, Prisma.MaintenanceTypeOrderByWithRelationInput> = z.object({
  id: SortOrderSchema.optional(),
  name: SortOrderSchema.optional(),
  description: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  intervalType: SortOrderSchema.optional(),
  intervalValue: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  equipmentId: SortOrderSchema.optional(),
  equipment: z.lazy(() => EquipmentOrderByWithRelationInputObjectSchema).optional(),
  questions: z.lazy(() => MaintenanceQuestionOrderByRelationAggregateInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceOrderByRelationAggregateInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeOrderByWithRelationInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  name: SortOrderSchema.optional(),
  description: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  intervalType: SortOrderSchema.optional(),
  intervalValue: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  equipmentId: SortOrderSchema.optional(),
  equipment: z.lazy(() => EquipmentOrderByWithRelationInputObjectSchema).optional(),
  questions: z.lazy(() => MaintenanceQuestionOrderByRelationAggregateInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceOrderByRelationAggregateInputObjectSchema).optional()
}).strict();
