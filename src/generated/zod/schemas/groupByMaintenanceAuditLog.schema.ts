import { z } from 'zod';
import { MaintenanceAuditLogWhereInputObjectSchema } from './objects/MaintenanceAuditLogWhereInput.schema';
import { MaintenanceAuditLogOrderByWithAggregationInputObjectSchema } from './objects/MaintenanceAuditLogOrderByWithAggregationInput.schema';
import { MaintenanceAuditLogScalarWhereWithAggregatesInputObjectSchema } from './objects/MaintenanceAuditLogScalarWhereWithAggregatesInput.schema';
import { MaintenanceAuditLogScalarFieldEnumSchema } from './enums/MaintenanceAuditLogScalarFieldEnum.schema';
import { MaintenanceAuditLogCountAggregateInputObjectSchema } from './objects/MaintenanceAuditLogCountAggregateInput.schema';
import { MaintenanceAuditLogMinAggregateInputObjectSchema } from './objects/MaintenanceAuditLogMinAggregateInput.schema';
import { MaintenanceAuditLogMaxAggregateInputObjectSchema } from './objects/MaintenanceAuditLogMaxAggregateInput.schema'

export const MaintenanceAuditLogGroupBySchema = z.object({ where: MaintenanceAuditLogWhereInputObjectSchema.optional(), orderBy: z.union([MaintenanceAuditLogOrderByWithAggregationInputObjectSchema, MaintenanceAuditLogOrderByWithAggregationInputObjectSchema.array()]).optional(), having: MaintenanceAuditLogScalarWhereWithAggregatesInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), by: z.array(MaintenanceAuditLogScalarFieldEnumSchema), _count: z.union([ z.literal(true), MaintenanceAuditLogCountAggregateInputObjectSchema ]).optional(), _min: MaintenanceAuditLogMinAggregateInputObjectSchema.optional(), _max: MaintenanceAuditLogMaxAggregateInputObjectSchema.optional() })