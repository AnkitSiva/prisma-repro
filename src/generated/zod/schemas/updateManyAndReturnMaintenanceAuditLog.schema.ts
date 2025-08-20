import { z } from 'zod';
import { MaintenanceAuditLogSelectObjectSchema } from './objects/MaintenanceAuditLogSelect.schema';
import { MaintenanceAuditLogUpdateManyMutationInputObjectSchema } from './objects/MaintenanceAuditLogUpdateManyMutationInput.schema';
import { MaintenanceAuditLogWhereInputObjectSchema } from './objects/MaintenanceAuditLogWhereInput.schema'

export const MaintenanceAuditLogUpdateManyAndReturnSchema = z.object({ select: MaintenanceAuditLogSelectObjectSchema.optional(), data: MaintenanceAuditLogUpdateManyMutationInputObjectSchema, where: MaintenanceAuditLogWhereInputObjectSchema.optional()  }).strict()