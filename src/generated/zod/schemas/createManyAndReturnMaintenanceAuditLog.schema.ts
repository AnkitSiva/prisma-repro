import { z } from 'zod';
import { MaintenanceAuditLogSelectObjectSchema } from './objects/MaintenanceAuditLogSelect.schema';
import { MaintenanceAuditLogCreateManyInputObjectSchema } from './objects/MaintenanceAuditLogCreateManyInput.schema'

export const MaintenanceAuditLogCreateManyAndReturnSchema = z.object({ select: MaintenanceAuditLogSelectObjectSchema.optional(), data: z.union([ MaintenanceAuditLogCreateManyInputObjectSchema, z.array(MaintenanceAuditLogCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() }).strict()