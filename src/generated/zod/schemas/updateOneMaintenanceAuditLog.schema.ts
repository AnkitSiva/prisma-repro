import { z } from 'zod';
import { MaintenanceAuditLogSelectObjectSchema } from './objects/MaintenanceAuditLogSelect.schema';
import { MaintenanceAuditLogIncludeObjectSchema } from './objects/MaintenanceAuditLogInclude.schema';
import { MaintenanceAuditLogUpdateInputObjectSchema } from './objects/MaintenanceAuditLogUpdateInput.schema';
import { MaintenanceAuditLogUncheckedUpdateInputObjectSchema } from './objects/MaintenanceAuditLogUncheckedUpdateInput.schema';
import { MaintenanceAuditLogWhereUniqueInputObjectSchema } from './objects/MaintenanceAuditLogWhereUniqueInput.schema'

export const MaintenanceAuditLogUpdateOneSchema = z.object({ select: MaintenanceAuditLogSelectObjectSchema.optional(), include: MaintenanceAuditLogIncludeObjectSchema.optional(), data: z.union([MaintenanceAuditLogUpdateInputObjectSchema, MaintenanceAuditLogUncheckedUpdateInputObjectSchema]), where: MaintenanceAuditLogWhereUniqueInputObjectSchema  })