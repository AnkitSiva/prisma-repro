import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { MaintenanceAnswerBooleanOrderByWithRelationInputObjectSchema } from './objects/MaintenanceAnswerBooleanOrderByWithRelationInput.schema';
import { MaintenanceAnswerBooleanWhereInputObjectSchema } from './objects/MaintenanceAnswerBooleanWhereInput.schema';
import { MaintenanceAnswerBooleanWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerBooleanWhereUniqueInput.schema';
import { MaintenanceAnswerBooleanCountAggregateInputObjectSchema } from './objects/MaintenanceAnswerBooleanCountAggregateInput.schema'

export const MaintenanceAnswerBooleanCountSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanCountArgs, Prisma.MaintenanceAnswerBooleanCountArgs> = z.object({ orderBy: z.union([MaintenanceAnswerBooleanOrderByWithRelationInputObjectSchema, MaintenanceAnswerBooleanOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAnswerBooleanWhereInputObjectSchema.optional(), cursor: MaintenanceAnswerBooleanWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), select: z.union([ z.literal(true), MaintenanceAnswerBooleanCountAggregateInputObjectSchema ]).optional() }).strict();

export const MaintenanceAnswerBooleanCountZodSchema = z.object({ orderBy: z.union([MaintenanceAnswerBooleanOrderByWithRelationInputObjectSchema, MaintenanceAnswerBooleanOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAnswerBooleanWhereInputObjectSchema.optional(), cursor: MaintenanceAnswerBooleanWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), select: z.union([ z.literal(true), MaintenanceAnswerBooleanCountAggregateInputObjectSchema ]).optional() }).strict();