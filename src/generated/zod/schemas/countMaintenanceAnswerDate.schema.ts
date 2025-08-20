import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { MaintenanceAnswerDateOrderByWithRelationInputObjectSchema } from './objects/MaintenanceAnswerDateOrderByWithRelationInput.schema';
import { MaintenanceAnswerDateWhereInputObjectSchema } from './objects/MaintenanceAnswerDateWhereInput.schema';
import { MaintenanceAnswerDateWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerDateWhereUniqueInput.schema';
import { MaintenanceAnswerDateCountAggregateInputObjectSchema } from './objects/MaintenanceAnswerDateCountAggregateInput.schema'

export const MaintenanceAnswerDateCountSchema: z.ZodType<Prisma.MaintenanceAnswerDateCountArgs, Prisma.MaintenanceAnswerDateCountArgs> = z.object({ orderBy: z.union([MaintenanceAnswerDateOrderByWithRelationInputObjectSchema, MaintenanceAnswerDateOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAnswerDateWhereInputObjectSchema.optional(), cursor: MaintenanceAnswerDateWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), select: z.union([ z.literal(true), MaintenanceAnswerDateCountAggregateInputObjectSchema ]).optional() }).strict();

export const MaintenanceAnswerDateCountZodSchema = z.object({ orderBy: z.union([MaintenanceAnswerDateOrderByWithRelationInputObjectSchema, MaintenanceAnswerDateOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAnswerDateWhereInputObjectSchema.optional(), cursor: MaintenanceAnswerDateWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), select: z.union([ z.literal(true), MaintenanceAnswerDateCountAggregateInputObjectSchema ]).optional() }).strict();