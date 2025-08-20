import { z } from 'zod';
import { MaintenanceAuditLogOrderByWithRelationInputObjectSchema } from './objects/MaintenanceAuditLogOrderByWithRelationInput.schema';
import { MaintenanceAuditLogWhereInputObjectSchema } from './objects/MaintenanceAuditLogWhereInput.schema';
import { MaintenanceAuditLogWhereUniqueInputObjectSchema } from './objects/MaintenanceAuditLogWhereUniqueInput.schema';
import { MaintenanceAuditLogCountAggregateInputObjectSchema } from './objects/MaintenanceAuditLogCountAggregateInput.schema';
import { MaintenanceAuditLogMinAggregateInputObjectSchema } from './objects/MaintenanceAuditLogMinAggregateInput.schema';
import { MaintenanceAuditLogMaxAggregateInputObjectSchema } from './objects/MaintenanceAuditLogMaxAggregateInput.schema'

export const MaintenanceAuditLogAggregateSchema = z.object({ orderBy: z.union([MaintenanceAuditLogOrderByWithRelationInputObjectSchema, MaintenanceAuditLogOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAuditLogWhereInputObjectSchema.optional(), cursor: MaintenanceAuditLogWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), _count: z.union([ z.literal(true), MaintenanceAuditLogCountAggregateInputObjectSchema ]).optional(), _min: MaintenanceAuditLogMinAggregateInputObjectSchema.optional(), _max: MaintenanceAuditLogMaxAggregateInputObjectSchema.optional() })