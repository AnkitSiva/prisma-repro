import { z } from 'zod';
import { MaintenanceAnswerDateOrderByWithRelationInputObjectSchema } from './objects/MaintenanceAnswerDateOrderByWithRelationInput.schema';
import { MaintenanceAnswerDateWhereInputObjectSchema } from './objects/MaintenanceAnswerDateWhereInput.schema';
import { MaintenanceAnswerDateWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerDateWhereUniqueInput.schema';
import { MaintenanceAnswerDateCountAggregateInputObjectSchema } from './objects/MaintenanceAnswerDateCountAggregateInput.schema';
import { MaintenanceAnswerDateMinAggregateInputObjectSchema } from './objects/MaintenanceAnswerDateMinAggregateInput.schema';
import { MaintenanceAnswerDateMaxAggregateInputObjectSchema } from './objects/MaintenanceAnswerDateMaxAggregateInput.schema'

export const MaintenanceAnswerDateAggregateSchema = z.object({ orderBy: z.union([MaintenanceAnswerDateOrderByWithRelationInputObjectSchema, MaintenanceAnswerDateOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAnswerDateWhereInputObjectSchema.optional(), cursor: MaintenanceAnswerDateWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), _count: z.union([ z.literal(true), MaintenanceAnswerDateCountAggregateInputObjectSchema ]).optional(), _min: MaintenanceAnswerDateMinAggregateInputObjectSchema.optional(), _max: MaintenanceAnswerDateMaxAggregateInputObjectSchema.optional() })