import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { MaintenanceQuestionIncludeObjectSchema } from './objects/MaintenanceQuestionInclude.schema';
import { MaintenanceQuestionOrderByWithRelationInputObjectSchema } from './objects/MaintenanceQuestionOrderByWithRelationInput.schema';
import { MaintenanceQuestionWhereInputObjectSchema } from './objects/MaintenanceQuestionWhereInput.schema';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './objects/MaintenanceQuestionWhereUniqueInput.schema';
import { MaintenanceQuestionScalarFieldEnumSchema } from './enums/MaintenanceQuestionScalarFieldEnum.schema';
import { MaintenanceTypeArgsObjectSchema } from './objects/MaintenanceTypeArgs.schema';
import { MaintenanceAnswerBooleanArgsObjectSchema } from './objects/MaintenanceAnswerBooleanArgs.schema';
import { MaintenanceAnswerTextArgsObjectSchema } from './objects/MaintenanceAnswerTextArgs.schema';
import { MaintenanceAnswerDateArgsObjectSchema } from './objects/MaintenanceAnswerDateArgs.schema';
import { MaintenanceQuestionCountOutputTypeArgsObjectSchema } from './objects/MaintenanceQuestionCountOutputTypeArgs.schema'

// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const MaintenanceQuestionFindFirstOrThrowSelectSchema: z.ZodType<Prisma.MaintenanceQuestionSelect, Prisma.MaintenanceQuestionSelect> = z.object({
    id: z.boolean().optional(),
    text: z.boolean().optional(),
    type: z.boolean().optional(),
    required: z.boolean().optional(),
    order: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    maintenanceType: z.boolean().optional(),
    maintenanceTypeId: z.boolean().optional(),
    booleanAnswers: z.boolean().optional(),
    textAnswers: z.boolean().optional(),
    dateAnswers: z.boolean().optional(),
    _count: z.boolean().optional()
  }).strict();

export const MaintenanceQuestionFindFirstOrThrowSelectZodSchema = z.object({
    id: z.boolean().optional(),
    text: z.boolean().optional(),
    type: z.boolean().optional(),
    required: z.boolean().optional(),
    order: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    maintenanceType: z.boolean().optional(),
    maintenanceTypeId: z.boolean().optional(),
    booleanAnswers: z.boolean().optional(),
    textAnswers: z.boolean().optional(),
    dateAnswers: z.boolean().optional(),
    _count: z.boolean().optional()
  }).strict();

export const MaintenanceQuestionFindFirstOrThrowSchema: z.ZodType<Prisma.MaintenanceQuestionFindFirstOrThrowArgs, Prisma.MaintenanceQuestionFindFirstOrThrowArgs> = z.object({ select: MaintenanceQuestionFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => MaintenanceQuestionIncludeObjectSchema.optional()), orderBy: z.union([MaintenanceQuestionOrderByWithRelationInputObjectSchema, MaintenanceQuestionOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceQuestionWhereInputObjectSchema.optional(), cursor: MaintenanceQuestionWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([MaintenanceQuestionScalarFieldEnumSchema, MaintenanceQuestionScalarFieldEnumSchema.array()]).optional() }).strict();

export const MaintenanceQuestionFindFirstOrThrowZodSchema = z.object({ select: MaintenanceQuestionFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => MaintenanceQuestionIncludeObjectSchema.optional()), orderBy: z.union([MaintenanceQuestionOrderByWithRelationInputObjectSchema, MaintenanceQuestionOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceQuestionWhereInputObjectSchema.optional(), cursor: MaintenanceQuestionWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([MaintenanceQuestionScalarFieldEnumSchema, MaintenanceQuestionScalarFieldEnumSchema.array()]).optional() }).strict();