import { z } from 'zod';
import { MaintenanceAuditLogUpdateManyMutationInputObjectSchema } from './objects/MaintenanceAuditLogUpdateManyMutationInput.schema';
import { MaintenanceAuditLogWhereInputObjectSchema } from './objects/MaintenanceAuditLogWhereInput.schema'

export const MaintenanceAuditLogUpdateManySchema = z.object({ data: MaintenanceAuditLogUpdateManyMutationInputObjectSchema, where: MaintenanceAuditLogWhereInputObjectSchema.optional()  })