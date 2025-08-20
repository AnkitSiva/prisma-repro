import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { MaintenanceAuditLogOrderByWithRelationInputObjectSchema } from './objects/MaintenanceAuditLogOrderByWithRelationInput.schema';
import { MaintenanceAuditLogWhereInputObjectSchema } from './objects/MaintenanceAuditLogWhereInput.schema';
import { MaintenanceAuditLogWhereUniqueInputObjectSchema } from './objects/MaintenanceAuditLogWhereUniqueInput.schema';
import { MaintenanceAuditLogCountAggregateInputObjectSchema } from './objects/MaintenanceAuditLogCountAggregateInput.schema'

export const MaintenanceAuditLogCountSchema: z.ZodType<Prisma.MaintenanceAuditLogCountArgs, Prisma.MaintenanceAuditLogCountArgs> = z.object({ orderBy: z.union([MaintenanceAuditLogOrderByWithRelationInputObjectSchema, MaintenanceAuditLogOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAuditLogWhereInputObjectSchema.optional(), cursor: MaintenanceAuditLogWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), select: z.union([ z.literal(true), MaintenanceAuditLogCountAggregateInputObjectSchema ]).optional() }).strict();

export const MaintenanceAuditLogCountZodSchema = z.object({ orderBy: z.union([MaintenanceAuditLogOrderByWithRelationInputObjectSchema, MaintenanceAuditLogOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAuditLogWhereInputObjectSchema.optional(), cursor: MaintenanceAuditLogWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), select: z.union([ z.literal(true), MaintenanceAuditLogCountAggregateInputObjectSchema ]).optional() }).strict();