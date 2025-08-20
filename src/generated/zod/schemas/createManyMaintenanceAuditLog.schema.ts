import { z } from 'zod';
import { MaintenanceAuditLogCreateManyInputObjectSchema } from './objects/MaintenanceAuditLogCreateManyInput.schema'

export const MaintenanceAuditLogCreateManySchema = z.object({ data: z.union([ MaintenanceAuditLogCreateManyInputObjectSchema, z.array(MaintenanceAuditLogCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() })