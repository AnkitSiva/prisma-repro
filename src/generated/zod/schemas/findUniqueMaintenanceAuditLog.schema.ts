import { z } from 'zod';
import { MaintenanceAuditLogSelectObjectSchema } from './objects/MaintenanceAuditLogSelect.schema';
import { MaintenanceAuditLogIncludeObjectSchema } from './objects/MaintenanceAuditLogInclude.schema';
import { MaintenanceAuditLogWhereUniqueInputObjectSchema } from './objects/MaintenanceAuditLogWhereUniqueInput.schema'

export const MaintenanceAuditLogFindUniqueSchema = z.object({ select: MaintenanceAuditLogSelectObjectSchema.optional(), include: MaintenanceAuditLogIncludeObjectSchema.optional(), where: MaintenanceAuditLogWhereUniqueInputObjectSchema })