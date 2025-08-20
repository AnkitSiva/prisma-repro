import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { MaintenanceProtocolIncludeObjectSchema } from './objects/MaintenanceProtocolInclude.schema';
import { MaintenanceProtocolOrderByWithRelationInputObjectSchema } from './objects/MaintenanceProtocolOrderByWithRelationInput.schema';
import { MaintenanceProtocolWhereInputObjectSchema } from './objects/MaintenanceProtocolWhereInput.schema';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './objects/MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolScalarFieldEnumSchema } from './enums/MaintenanceProtocolScalarFieldEnum.schema';
import { MaintenanceArgsObjectSchema } from './objects/MaintenanceArgs.schema';
import { UserArgsObjectSchema } from './objects/UserArgs.schema';
import { MaintenanceAnswerBooleanArgsObjectSchema } from './objects/MaintenanceAnswerBooleanArgs.schema';
import { MaintenanceAnswerTextArgsObjectSchema } from './objects/MaintenanceAnswerTextArgs.schema';
import { MaintenanceAnswerDateArgsObjectSchema } from './objects/MaintenanceAnswerDateArgs.schema';
import { MaintenanceProtocolCountOutputTypeArgsObjectSchema } from './objects/MaintenanceProtocolCountOutputTypeArgs.schema'

// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const MaintenanceProtocolFindFirstOrThrowSelectSchema: z.ZodType<Prisma.MaintenanceProtocolSelect, Prisma.MaintenanceProtocolSelect> = z.object({
    id: z.boolean().optional(),
    revision: z.boolean().optional(),
    signatureUrl: z.boolean().optional(),
    signedAt: z.boolean().optional(),
    signedBy: z.boolean().optional(),
    completedAt: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    maintenance: z.boolean().optional(),
    maintenanceId: z.boolean().optional(),
    createdBy: z.boolean().optional(),
    createdById: z.boolean().optional(),
    booleanAnswers: z.boolean().optional(),
    textAnswers: z.boolean().optional(),
    dateAnswers: z.boolean().optional(),
    _count: z.boolean().optional()
  }).strict();

export const MaintenanceProtocolFindFirstOrThrowSelectZodSchema = z.object({
    id: z.boolean().optional(),
    revision: z.boolean().optional(),
    signatureUrl: z.boolean().optional(),
    signedAt: z.boolean().optional(),
    signedBy: z.boolean().optional(),
    completedAt: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    maintenance: z.boolean().optional(),
    maintenanceId: z.boolean().optional(),
    createdBy: z.boolean().optional(),
    createdById: z.boolean().optional(),
    booleanAnswers: z.boolean().optional(),
    textAnswers: z.boolean().optional(),
    dateAnswers: z.boolean().optional(),
    _count: z.boolean().optional()
  }).strict();

export const MaintenanceProtocolFindFirstOrThrowSchema: z.ZodType<Prisma.MaintenanceProtocolFindFirstOrThrowArgs, Prisma.MaintenanceProtocolFindFirstOrThrowArgs> = z.object({ select: MaintenanceProtocolFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => MaintenanceProtocolIncludeObjectSchema.optional()), orderBy: z.union([MaintenanceProtocolOrderByWithRelationInputObjectSchema, MaintenanceProtocolOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceProtocolWhereInputObjectSchema.optional(), cursor: MaintenanceProtocolWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([MaintenanceProtocolScalarFieldEnumSchema, MaintenanceProtocolScalarFieldEnumSchema.array()]).optional() }).strict();

export const MaintenanceProtocolFindFirstOrThrowZodSchema = z.object({ select: MaintenanceProtocolFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => MaintenanceProtocolIncludeObjectSchema.optional()), orderBy: z.union([MaintenanceProtocolOrderByWithRelationInputObjectSchema, MaintenanceProtocolOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceProtocolWhereInputObjectSchema.optional(), cursor: MaintenanceProtocolWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([MaintenanceProtocolScalarFieldEnumSchema, MaintenanceProtocolScalarFieldEnumSchema.array()]).optional() }).strict();