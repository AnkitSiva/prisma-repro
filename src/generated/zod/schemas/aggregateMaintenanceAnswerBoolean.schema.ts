import { z } from 'zod';
import { MaintenanceAnswerBooleanOrderByWithRelationInputObjectSchema } from './objects/MaintenanceAnswerBooleanOrderByWithRelationInput.schema';
import { MaintenanceAnswerBooleanWhereInputObjectSchema } from './objects/MaintenanceAnswerBooleanWhereInput.schema';
import { MaintenanceAnswerBooleanWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerBooleanWhereUniqueInput.schema';
import { MaintenanceAnswerBooleanCountAggregateInputObjectSchema } from './objects/MaintenanceAnswerBooleanCountAggregateInput.schema';
import { MaintenanceAnswerBooleanMinAggregateInputObjectSchema } from './objects/MaintenanceAnswerBooleanMinAggregateInput.schema';
import { MaintenanceAnswerBooleanMaxAggregateInputObjectSchema } from './objects/MaintenanceAnswerBooleanMaxAggregateInput.schema'

export const MaintenanceAnswerBooleanAggregateSchema = z.object({ orderBy: z.union([MaintenanceAnswerBooleanOrderByWithRelationInputObjectSchema, MaintenanceAnswerBooleanOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAnswerBooleanWhereInputObjectSchema.optional(), cursor: MaintenanceAnswerBooleanWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), _count: z.union([ z.literal(true), MaintenanceAnswerBooleanCountAggregateInputObjectSchema ]).optional(), _min: MaintenanceAnswerBooleanMinAggregateInputObjectSchema.optional(), _max: MaintenanceAnswerBooleanMaxAggregateInputObjectSchema.optional() })