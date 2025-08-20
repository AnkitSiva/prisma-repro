import { z } from 'zod';
import { MaintenanceAuditLogSelectObjectSchema } from './objects/MaintenanceAuditLogSelect.schema';
import { MaintenanceAuditLogIncludeObjectSchema } from './objects/MaintenanceAuditLogInclude.schema';
import { MaintenanceAuditLogWhereUniqueInputObjectSchema } from './objects/MaintenanceAuditLogWhereUniqueInput.schema';
import { MaintenanceAuditLogCreateInputObjectSchema } from './objects/MaintenanceAuditLogCreateInput.schema';
import { MaintenanceAuditLogUncheckedCreateInputObjectSchema } from './objects/MaintenanceAuditLogUncheckedCreateInput.schema';
import { MaintenanceAuditLogUpdateInputObjectSchema } from './objects/MaintenanceAuditLogUpdateInput.schema';
import { MaintenanceAuditLogUncheckedUpdateInputObjectSchema } from './objects/MaintenanceAuditLogUncheckedUpdateInput.schema'

export const MaintenanceAuditLogUpsertSchema = z.object({ select: MaintenanceAuditLogSelectObjectSchema.optional(), include: MaintenanceAuditLogIncludeObjectSchema.optional(), where: MaintenanceAuditLogWhereUniqueInputObjectSchema, create: z.union([ MaintenanceAuditLogCreateInputObjectSchema, MaintenanceAuditLogUncheckedCreateInputObjectSchema ]), update: z.union([ MaintenanceAuditLogUpdateInputObjectSchema, MaintenanceAuditLogUncheckedUpdateInputObjectSchema ])  })