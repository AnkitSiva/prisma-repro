import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentArgsObjectSchema } from './EquipmentArgs.schema';
import { MaintenanceTypeArgsObjectSchema } from './MaintenanceTypeArgs.schema';
import { UserArgsObjectSchema } from './UserArgs.schema';
import { FileFindManySchema } from '../findManyFile.schema';
import { MaintenanceProtocolFindManySchema } from '../findManyMaintenanceProtocol.schema';
import { MaintenanceAuditLogFindManySchema } from '../findManyMaintenanceAuditLog.schema';
import { MaintenanceCountOutputTypeArgsObjectSchema } from './MaintenanceCountOutputTypeArgs.schema'

export const MaintenanceIncludeObjectSchema: z.ZodType<Prisma.MaintenanceInclude, Prisma.MaintenanceInclude> = z.object({
  equipment: z.union([z.boolean(), z.lazy(() => EquipmentArgsObjectSchema)]).optional(),
  maintenanceType: z.union([z.boolean(), z.lazy(() => MaintenanceTypeArgsObjectSchema)]).optional(),
  assignedTo: z.union([z.boolean(), z.lazy(() => UserArgsObjectSchema)]).optional(),
  files: z.union([z.boolean(), z.lazy(() => FileFindManySchema)]).optional(),
  protocols: z.union([z.boolean(), z.lazy(() => MaintenanceProtocolFindManySchema)]).optional(),
  auditLogs: z.union([z.boolean(), z.lazy(() => MaintenanceAuditLogFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => MaintenanceCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const MaintenanceIncludeObjectZodSchema = z.object({
  equipment: z.union([z.boolean(), z.lazy(() => EquipmentArgsObjectSchema)]).optional(),
  maintenanceType: z.union([z.boolean(), z.lazy(() => MaintenanceTypeArgsObjectSchema)]).optional(),
  assignedTo: z.union([z.boolean(), z.lazy(() => UserArgsObjectSchema)]).optional(),
  files: z.union([z.boolean(), z.lazy(() => FileFindManySchema)]).optional(),
  protocols: z.union([z.boolean(), z.lazy(() => MaintenanceProtocolFindManySchema)]).optional(),
  auditLogs: z.union([z.boolean(), z.lazy(() => MaintenanceAuditLogFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => MaintenanceCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
