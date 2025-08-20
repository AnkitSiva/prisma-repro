import { z } from 'zod';
import { MaintenanceAuditLogSelectObjectSchema } from './objects/MaintenanceAuditLogSelect.schema';
import { MaintenanceAuditLogIncludeObjectSchema } from './objects/MaintenanceAuditLogInclude.schema';
import { MaintenanceAuditLogCreateInputObjectSchema } from './objects/MaintenanceAuditLogCreateInput.schema';
import { MaintenanceAuditLogUncheckedCreateInputObjectSchema } from './objects/MaintenanceAuditLogUncheckedCreateInput.schema'

export const MaintenanceAuditLogCreateOneSchema = z.object({ select: MaintenanceAuditLogSelectObjectSchema.optional(), include: MaintenanceAuditLogIncludeObjectSchema.optional(), data: z.union([MaintenanceAuditLogCreateInputObjectSchema, MaintenanceAuditLogUncheckedCreateInputObjectSchema])  })