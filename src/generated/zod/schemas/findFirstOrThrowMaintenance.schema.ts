import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { MaintenanceIncludeObjectSchema } from './objects/MaintenanceInclude.schema';
import { MaintenanceOrderByWithRelationInputObjectSchema } from './objects/MaintenanceOrderByWithRelationInput.schema';
import { MaintenanceWhereInputObjectSchema } from './objects/MaintenanceWhereInput.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './objects/MaintenanceWhereUniqueInput.schema';
import { MaintenanceScalarFieldEnumSchema } from './enums/MaintenanceScalarFieldEnum.schema';
import { EquipmentArgsObjectSchema } from './objects/EquipmentArgs.schema';
import { MaintenanceTypeArgsObjectSchema } from './objects/MaintenanceTypeArgs.schema';
import { UserArgsObjectSchema } from './objects/UserArgs.schema';
import { FileArgsObjectSchema } from './objects/FileArgs.schema';
import { MaintenanceProtocolArgsObjectSchema } from './objects/MaintenanceProtocolArgs.schema';
import { MaintenanceAuditLogArgsObjectSchema } from './objects/MaintenanceAuditLogArgs.schema';
import { MaintenanceCountOutputTypeArgsObjectSchema } from './objects/MaintenanceCountOutputTypeArgs.schema'

// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const MaintenanceFindFirstOrThrowSelectSchema: z.ZodType<Prisma.MaintenanceSelect, Prisma.MaintenanceSelect> = z.object({
    id: z.boolean().optional(),
    scheduledAt: z.boolean().optional(),
    completedAt: z.boolean().optional(),
    status: z.boolean().optional(),
    notes: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    equipment: z.boolean().optional(),
    equipmentId: z.boolean().optional(),
    maintenanceType: z.boolean().optional(),
    maintenanceTypeId: z.boolean().optional(),
    assignedTo: z.boolean().optional(),
    assignedToId: z.boolean().optional(),
    files: z.boolean().optional(),
    protocols: z.boolean().optional(),
    auditLogs: z.boolean().optional(),
    _count: z.boolean().optional()
  }).strict();

export const MaintenanceFindFirstOrThrowSelectZodSchema = z.object({
    id: z.boolean().optional(),
    scheduledAt: z.boolean().optional(),
    completedAt: z.boolean().optional(),
    status: z.boolean().optional(),
    notes: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    equipment: z.boolean().optional(),
    equipmentId: z.boolean().optional(),
    maintenanceType: z.boolean().optional(),
    maintenanceTypeId: z.boolean().optional(),
    assignedTo: z.boolean().optional(),
    assignedToId: z.boolean().optional(),
    files: z.boolean().optional(),
    protocols: z.boolean().optional(),
    auditLogs: z.boolean().optional(),
    _count: z.boolean().optional()
  }).strict();

export const MaintenanceFindFirstOrThrowSchema: z.ZodType<Prisma.MaintenanceFindFirstOrThrowArgs, Prisma.MaintenanceFindFirstOrThrowArgs> = z.object({ select: MaintenanceFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => MaintenanceIncludeObjectSchema.optional()), orderBy: z.union([MaintenanceOrderByWithRelationInputObjectSchema, MaintenanceOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceWhereInputObjectSchema.optional(), cursor: MaintenanceWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([MaintenanceScalarFieldEnumSchema, MaintenanceScalarFieldEnumSchema.array()]).optional() }).strict();

export const MaintenanceFindFirstOrThrowZodSchema = z.object({ select: MaintenanceFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => MaintenanceIncludeObjectSchema.optional()), orderBy: z.union([MaintenanceOrderByWithRelationInputObjectSchema, MaintenanceOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceWhereInputObjectSchema.optional(), cursor: MaintenanceWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([MaintenanceScalarFieldEnumSchema, MaintenanceScalarFieldEnumSchema.array()]).optional() }).strict();