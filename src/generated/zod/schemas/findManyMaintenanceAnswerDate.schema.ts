import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { MaintenanceAnswerDateIncludeObjectSchema } from './objects/MaintenanceAnswerDateInclude.schema';
import { MaintenanceAnswerDateOrderByWithRelationInputObjectSchema } from './objects/MaintenanceAnswerDateOrderByWithRelationInput.schema';
import { MaintenanceAnswerDateWhereInputObjectSchema } from './objects/MaintenanceAnswerDateWhereInput.schema';
import { MaintenanceAnswerDateWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerDateWhereUniqueInput.schema';
import { MaintenanceAnswerDateScalarFieldEnumSchema } from './enums/MaintenanceAnswerDateScalarFieldEnum.schema';
import { MaintenanceProtocolArgsObjectSchema } from './objects/MaintenanceProtocolArgs.schema';
import { MaintenanceQuestionArgsObjectSchema } from './objects/MaintenanceQuestionArgs.schema'

// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const MaintenanceAnswerDateFindManySelectSchema: z.ZodType<Prisma.MaintenanceAnswerDateSelect, Prisma.MaintenanceAnswerDateSelect> = z.object({
    id: z.boolean().optional(),
    value: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    protocol: z.boolean().optional(),
    protocolId: z.boolean().optional(),
    question: z.boolean().optional(),
    questionId: z.boolean().optional()
  }).strict();

export const MaintenanceAnswerDateFindManySelectZodSchema = z.object({
    id: z.boolean().optional(),
    value: z.boolean().optional(),
    createdAt: z.boolean().optional(),
    updatedAt: z.boolean().optional(),
    protocol: z.boolean().optional(),
    protocolId: z.boolean().optional(),
    question: z.boolean().optional(),
    questionId: z.boolean().optional()
  }).strict();

export const MaintenanceAnswerDateFindManySchema: z.ZodType<Prisma.MaintenanceAnswerDateFindManyArgs, Prisma.MaintenanceAnswerDateFindManyArgs> = z.object({ select: MaintenanceAnswerDateFindManySelectSchema.optional(), include: z.lazy(() => MaintenanceAnswerDateIncludeObjectSchema.optional()), orderBy: z.union([MaintenanceAnswerDateOrderByWithRelationInputObjectSchema, MaintenanceAnswerDateOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAnswerDateWhereInputObjectSchema.optional(), cursor: MaintenanceAnswerDateWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([MaintenanceAnswerDateScalarFieldEnumSchema, MaintenanceAnswerDateScalarFieldEnumSchema.array()]).optional() }).strict();

export const MaintenanceAnswerDateFindManyZodSchema = z.object({ select: MaintenanceAnswerDateFindManySelectSchema.optional(), include: z.lazy(() => MaintenanceAnswerDateIncludeObjectSchema.optional()), orderBy: z.union([MaintenanceAnswerDateOrderByWithRelationInputObjectSchema, MaintenanceAnswerDateOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAnswerDateWhereInputObjectSchema.optional(), cursor: MaintenanceAnswerDateWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([MaintenanceAnswerDateScalarFieldEnumSchema, MaintenanceAnswerDateScalarFieldEnumSchema.array()]).optional() }).strict();