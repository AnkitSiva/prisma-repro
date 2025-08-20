import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { MaintenanceAnswerTextOrderByWithRelationInputObjectSchema } from './objects/MaintenanceAnswerTextOrderByWithRelationInput.schema';
import { MaintenanceAnswerTextWhereInputObjectSchema } from './objects/MaintenanceAnswerTextWhereInput.schema';
import { MaintenanceAnswerTextWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerTextWhereUniqueInput.schema';
import { MaintenanceAnswerTextCountAggregateInputObjectSchema } from './objects/MaintenanceAnswerTextCountAggregateInput.schema'

export const MaintenanceAnswerTextCountSchema: z.ZodType<Prisma.MaintenanceAnswerTextCountArgs, Prisma.MaintenanceAnswerTextCountArgs> = z.object({ orderBy: z.union([MaintenanceAnswerTextOrderByWithRelationInputObjectSchema, MaintenanceAnswerTextOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAnswerTextWhereInputObjectSchema.optional(), cursor: MaintenanceAnswerTextWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), select: z.union([ z.literal(true), MaintenanceAnswerTextCountAggregateInputObjectSchema ]).optional() }).strict();

export const MaintenanceAnswerTextCountZodSchema = z.object({ orderBy: z.union([MaintenanceAnswerTextOrderByWithRelationInputObjectSchema, MaintenanceAnswerTextOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAnswerTextWhereInputObjectSchema.optional(), cursor: MaintenanceAnswerTextWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), select: z.union([ z.literal(true), MaintenanceAnswerTextCountAggregateInputObjectSchema ]).optional() }).strict();