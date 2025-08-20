import { z } from 'zod';
import { MaintenanceAuditLogWhereInputObjectSchema } from './objects/MaintenanceAuditLogWhereInput.schema'

export const MaintenanceAuditLogDeleteManySchema = z.object({ where: MaintenanceAuditLogWhereInputObjectSchema.optional()  })