import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { MaintenanceAnswerBooleanIncludeObjectSchema } from './objects/MaintenanceAnswerBooleanInclude.schema';
import { MaintenanceAnswerBooleanOrderByWithRelationInputObjectSchema } from './objects/MaintenanceAnswerBooleanOrderByWithRelationInput.schema';
import { MaintenanceAnswerBooleanWhereInputObjectSchema } from './objects/MaintenanceAnswerBooleanWhereInput.schema';
import { MaintenanceAnswerBooleanWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerBooleanWhereUniqueInput.schema';
import { MaintenanceAnswerBooleanScalarFieldEnumSchema } from './enums/MaintenanceAnswerBooleanScalarFieldEnum.schema';
import { MaintenanceProtocolArgsObjectSchema } from './objects/MaintenanceProtocolArgs.schema';
import { MaintenanceQuestionArgsObjectSchema } from './objects/MaintenanceQuestionArgs.schema'

// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const MaintenanceAnswerBooleanFindFirstSelectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanSelect, Prisma.MaintenanceAnswerBooleanSelect> = z.object({
    id: z.boolean().optional(),
    value: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    protocol: z.boolean().optional(),
    protocolId: z.boolean().optional(),
    question: z.boolean().optional(),
    questionId: z.boolean().optional()
  }).strict();

export const MaintenanceAnswerBooleanFindFirstSelectZodSchema = z.object({
    id: z.boolean().optional(),
    value: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    protocol: z.boolean().optional(),
    protocolId: z.boolean().optional(),
    question: z.boolean().optional(),
    questionId: z.boolean().optional()
  }).strict();

export const MaintenanceAnswerBooleanFindFirstSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanFindFirstArgs, Prisma.MaintenanceAnswerBooleanFindFirstArgs> = z.object({ select: MaintenanceAnswerBooleanFindFirstSelectSchema.optional(), include: z.lazy(() => MaintenanceAnswerBooleanIncludeObjectSchema.optional()), orderBy: z.union([MaintenanceAnswerBooleanOrderByWithRelationInputObjectSchema, MaintenanceAnswerBooleanOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAnswerBooleanWhereInputObjectSchema.optional(), cursor: MaintenanceAnswerBooleanWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([MaintenanceAnswerBooleanScalarFieldEnumSchema, MaintenanceAnswerBooleanScalarFieldEnumSchema.array()]).optional() }).strict();

export const MaintenanceAnswerBooleanFindFirstZodSchema = z.object({ select: MaintenanceAnswerBooleanFindFirstSelectSchema.optional(), include: z.lazy(() => MaintenanceAnswerBooleanIncludeObjectSchema.optional()), orderBy: z.union([MaintenanceAnswerBooleanOrderByWithRelationInputObjectSchema, MaintenanceAnswerBooleanOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAnswerBooleanWhereInputObjectSchema.optional(), cursor: MaintenanceAnswerBooleanWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([MaintenanceAnswerBooleanScalarFieldEnumSchema, MaintenanceAnswerBooleanScalarFieldEnumSchema.array()]).optional() }).strict();