import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentArgsObjectSchema } from './EquipmentArgs.schema';
import { MaintenanceTypeArgsObjectSchema } from './MaintenanceTypeArgs.schema';
import { UserArgsObjectSchema } from './UserArgs.schema';
import { FileFindManySchema } from '../findManyFile.schema';
import { MaintenanceProtocolFindManySchema } from '../findManyMaintenanceProtocol.schema';
import { MaintenanceAuditLogFindManySchema } from '../findManyMaintenanceAuditLog.schema';
import { MaintenanceCountOutputTypeArgsObjectSchema } from './MaintenanceCountOutputTypeArgs.schema'

export const MaintenanceSelectObjectSchema: z.ZodType<Prisma.MaintenanceSelect, Prisma.MaintenanceSelect> = z.object({
  id: z.boolean().optional(),
  scheduledAt: z.boolean().optional(),
  completedAt: z.boolean().optional(),
  status: z.boolean().optional(),
  notes: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  equipment: z.union([z.boolean(), z.lazy(() => EquipmentArgsObjectSchema)]).optional(),
  equipmentId: z.boolean().optional(),
  maintenanceType: z.union([z.boolean(), z.lazy(() => MaintenanceTypeArgsObjectSchema)]).optional(),
  maintenanceTypeId: z.boolean().optional(),
  assignedTo: z.union([z.boolean(), z.lazy(() => UserArgsObjectSchema)]).optional(),
  assignedToId: z.boolean().optional(),
  files: z.union([z.boolean(), z.lazy(() => FileFindManySchema)]).optional(),
  protocols: z.union([z.boolean(), z.lazy(() => MaintenanceProtocolFindManySchema)]).optional(),
  auditLogs: z.union([z.boolean(), z.lazy(() => MaintenanceAuditLogFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => MaintenanceCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const MaintenanceSelectObjectZodSchema = z.object({
  id: z.boolean().optional(),
  scheduledAt: z.boolean().optional(),
  completedAt: z.boolean().optional(),
  status: z.boolean().optional(),
  notes: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  equipment: z.union([z.boolean(), z.lazy(() => EquipmentArgsObjectSchema)]).optional(),
  equipmentId: z.boolean().optional(),
  maintenanceType: z.union([z.boolean(), z.lazy(() => MaintenanceTypeArgsObjectSchema)]).optional(),
  maintenanceTypeId: z.boolean().optional(),
  assignedTo: z.union([z.boolean(), z.lazy(() => UserArgsObjectSchema)]).optional(),
  assignedToId: z.boolean().optional(),
  files: z.union([z.boolean(), z.lazy(() => FileFindManySchema)]).optional(),
  protocols: z.union([z.boolean(), z.lazy(() => MaintenanceProtocolFindManySchema)]).optional(),
  auditLogs: z.union([z.boolean(), z.lazy(() => MaintenanceAuditLogFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => MaintenanceCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
