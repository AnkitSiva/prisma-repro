import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { MaintenanceAuditLogIncludeObjectSchema } from './objects/MaintenanceAuditLogInclude.schema';
import { MaintenanceAuditLogOrderByWithRelationInputObjectSchema } from './objects/MaintenanceAuditLogOrderByWithRelationInput.schema';
import { MaintenanceAuditLogWhereInputObjectSchema } from './objects/MaintenanceAuditLogWhereInput.schema';
import { MaintenanceAuditLogWhereUniqueInputObjectSchema } from './objects/MaintenanceAuditLogWhereUniqueInput.schema';
import { MaintenanceAuditLogScalarFieldEnumSchema } from './enums/MaintenanceAuditLogScalarFieldEnum.schema';
import { MaintenanceArgsObjectSchema } from './objects/MaintenanceArgs.schema';
import { UserArgsObjectSchema } from './objects/UserArgs.schema'

// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const MaintenanceAuditLogFindFirstOrThrowSelectSchema: z.ZodType<Prisma.MaintenanceAuditLogSelect, Prisma.MaintenanceAuditLogSelect> = z.object({
    id: z.boolean().optional(),
    action: z.boolean().optional(),
    oldValue: z.boolean().optional(),
    newValue: z.boolean().optional(),
    description: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    maintenance: z.boolean().optional(),
    maintenanceId: z.boolean().optional(),
    user: z.boolean().optional(),
    userId: z.boolean().optional()
  }).strict();

export const MaintenanceAuditLogFindFirstOrThrowSelectZodSchema = z.object({
    id: z.boolean().optional(),
    action: z.boolean().optional(),
    oldValue: z.boolean().optional(),
    newValue: z.boolean().optional(),
    description: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    maintenance: z.boolean().optional(),
    maintenanceId: z.boolean().optional(),
    user: z.boolean().optional(),
    userId: z.boolean().optional()
  }).strict();

export const MaintenanceAuditLogFindFirstOrThrowSchema: z.ZodType<Prisma.MaintenanceAuditLogFindFirstOrThrowArgs, Prisma.MaintenanceAuditLogFindFirstOrThrowArgs> = z.object({ select: MaintenanceAuditLogFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => MaintenanceAuditLogIncludeObjectSchema.optional()), orderBy: z.union([MaintenanceAuditLogOrderByWithRelationInputObjectSchema, MaintenanceAuditLogOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAuditLogWhereInputObjectSchema.optional(), cursor: MaintenanceAuditLogWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([MaintenanceAuditLogScalarFieldEnumSchema, MaintenanceAuditLogScalarFieldEnumSchema.array()]).optional() }).strict();

export const MaintenanceAuditLogFindFirstOrThrowZodSchema = z.object({ select: MaintenanceAuditLogFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => MaintenanceAuditLogIncludeObjectSchema.optional()), orderBy: z.union([MaintenanceAuditLogOrderByWithRelationInputObjectSchema, MaintenanceAuditLogOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAuditLogWhereInputObjectSchema.optional(), cursor: MaintenanceAuditLogWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([MaintenanceAuditLogScalarFieldEnumSchema, MaintenanceAuditLogScalarFieldEnumSchema.array()]).optional() }).strict();