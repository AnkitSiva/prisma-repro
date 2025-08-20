import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { SortOrderInputObjectSchema } from './SortOrderInput.schema';
import { EquipmentOrderByWithRelationInputObjectSchema } from './EquipmentOrderByWithRelationInput.schema';
import { MaintenanceTypeOrderByWithRelationInputObjectSchema } from './MaintenanceTypeOrderByWithRelationInput.schema';
import { UserOrderByWithRelationInputObjectSchema } from './UserOrderByWithRelationInput.schema';
import { FileOrderByRelationAggregateInputObjectSchema } from './FileOrderByRelationAggregateInput.schema';
import { MaintenanceProtocolOrderByRelationAggregateInputObjectSchema } from './MaintenanceProtocolOrderByRelationAggregateInput.schema';
import { MaintenanceAuditLogOrderByRelationAggregateInputObjectSchema } from './MaintenanceAuditLogOrderByRelationAggregateInput.schema'

export const MaintenanceOrderByWithRelationInputObjectSchema: z.ZodType<Prisma.MaintenanceOrderByWithRelationInput, Prisma.MaintenanceOrderByWithRelationInput> = z.object({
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
  equipment: z.lazy(() => EquipmentOrderByWithRelationInputObjectSchema).optional(),
  maintenanceType: z.lazy(() => MaintenanceTypeOrderByWithRelationInputObjectSchema).optional(),
  assignedTo: z.lazy(() => UserOrderByWithRelationInputObjectSchema).optional(),
  files: z.lazy(() => FileOrderByRelationAggregateInputObjectSchema).optional(),
  protocols: z.lazy(() => MaintenanceProtocolOrderByRelationAggregateInputObjectSchema).optional(),
  auditLogs: z.lazy(() => MaintenanceAuditLogOrderByRelationAggregateInputObjectSchema).optional()
}).strict();
export const MaintenanceOrderByWithRelationInputObjectZodSchema = z.object({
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
  equipment: z.lazy(() => EquipmentOrderByWithRelationInputObjectSchema).optional(),
  maintenanceType: z.lazy(() => MaintenanceTypeOrderByWithRelationInputObjectSchema).optional(),
  assignedTo: z.lazy(() => UserOrderByWithRelationInputObjectSchema).optional(),
  files: z.lazy(() => FileOrderByRelationAggregateInputObjectSchema).optional(),
  protocols: z.lazy(() => MaintenanceProtocolOrderByRelationAggregateInputObjectSchema).optional(),
  auditLogs: z.lazy(() => MaintenanceAuditLogOrderByRelationAggregateInputObjectSchema).optional()
}).strict();
