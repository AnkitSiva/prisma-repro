import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { MaintenanceQuestionOrderByWithRelationInputObjectSchema } from './objects/MaintenanceQuestionOrderByWithRelationInput.schema';
import { MaintenanceQuestionWhereInputObjectSchema } from './objects/MaintenanceQuestionWhereInput.schema';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './objects/MaintenanceQuestionWhereUniqueInput.schema';
import { MaintenanceQuestionCountAggregateInputObjectSchema } from './objects/MaintenanceQuestionCountAggregateInput.schema'

export const MaintenanceQuestionCountSchema: z.ZodType<Prisma.MaintenanceQuestionCountArgs, Prisma.MaintenanceQuestionCountArgs> = z.object({ orderBy: z.union([MaintenanceQuestionOrderByWithRelationInputObjectSchema, MaintenanceQuestionOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceQuestionWhereInputObjectSchema.optional(), cursor: MaintenanceQuestionWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), select: z.union([ z.literal(true), MaintenanceQuestionCountAggregateInputObjectSchema ]).optional() }).strict();

export const MaintenanceQuestionCountZodSchema = z.object({ orderBy: z.union([MaintenanceQuestionOrderByWithRelationInputObjectSchema, MaintenanceQuestionOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceQuestionWhereInputObjectSchema.optional(), cursor: MaintenanceQuestionWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), select: z.union([ z.literal(true), MaintenanceQuestionCountAggregateInputObjectSchema ]).optional() }).strict();