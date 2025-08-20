import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { MaintenanceAnswerTextIncludeObjectSchema } from './objects/MaintenanceAnswerTextInclude.schema';
import { MaintenanceAnswerTextOrderByWithRelationInputObjectSchema } from './objects/MaintenanceAnswerTextOrderByWithRelationInput.schema';
import { MaintenanceAnswerTextWhereInputObjectSchema } from './objects/MaintenanceAnswerTextWhereInput.schema';
import { MaintenanceAnswerTextWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerTextWhereUniqueInput.schema';
import { MaintenanceAnswerTextScalarFieldEnumSchema } from './enums/MaintenanceAnswerTextScalarFieldEnum.schema';
import { MaintenanceProtocolArgsObjectSchema } from './objects/MaintenanceProtocolArgs.schema';
import { MaintenanceQuestionArgsObjectSchema } from './objects/MaintenanceQuestionArgs.schema'

// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const MaintenanceAnswerTextFindFirstSelectSchema: z.ZodType<Prisma.MaintenanceAnswerTextSelect, Prisma.MaintenanceAnswerTextSelect> = z.object({
    id: z.boolean().optional(),
    value: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    protocol: z.boolean().optional(),
    protocolId: z.boolean().optional(),
    question: z.boolean().optional(),
    questionId: z.boolean().optional()
  }).strict();

export const MaintenanceAnswerTextFindFirstSelectZodSchema = z.object({
    id: z.boolean().optional(),
    value: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    protocol: z.boolean().optional(),
    protocolId: z.boolean().optional(),
    question: z.boolean().optional(),
    questionId: z.boolean().optional()
  }).strict();

export const MaintenanceAnswerTextFindFirstSchema: z.ZodType<Prisma.MaintenanceAnswerTextFindFirstArgs, Prisma.MaintenanceAnswerTextFindFirstArgs> = z.object({ select: MaintenanceAnswerTextFindFirstSelectSchema.optional(), include: z.lazy(() => MaintenanceAnswerTextIncludeObjectSchema.optional()), orderBy: z.union([MaintenanceAnswerTextOrderByWithRelationInputObjectSchema, MaintenanceAnswerTextOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAnswerTextWhereInputObjectSchema.optional(), cursor: MaintenanceAnswerTextWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([MaintenanceAnswerTextScalarFieldEnumSchema, MaintenanceAnswerTextScalarFieldEnumSchema.array()]).optional() }).strict();

export const MaintenanceAnswerTextFindFirstZodSchema = z.object({ select: MaintenanceAnswerTextFindFirstSelectSchema.optional(), include: z.lazy(() => MaintenanceAnswerTextIncludeObjectSchema.optional()), orderBy: z.union([MaintenanceAnswerTextOrderByWithRelationInputObjectSchema, MaintenanceAnswerTextOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAnswerTextWhereInputObjectSchema.optional(), cursor: MaintenanceAnswerTextWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([MaintenanceAnswerTextScalarFieldEnumSchema, MaintenanceAnswerTextScalarFieldEnumSchema.array()]).optional() }).strict();