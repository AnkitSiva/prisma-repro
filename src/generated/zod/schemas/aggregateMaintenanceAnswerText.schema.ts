import { z } from 'zod';
import { MaintenanceAnswerTextOrderByWithRelationInputObjectSchema } from './objects/MaintenanceAnswerTextOrderByWithRelationInput.schema';
import { MaintenanceAnswerTextWhereInputObjectSchema } from './objects/MaintenanceAnswerTextWhereInput.schema';
import { MaintenanceAnswerTextWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerTextWhereUniqueInput.schema';
import { MaintenanceAnswerTextCountAggregateInputObjectSchema } from './objects/MaintenanceAnswerTextCountAggregateInput.schema';
import { MaintenanceAnswerTextMinAggregateInputObjectSchema } from './objects/MaintenanceAnswerTextMinAggregateInput.schema';
import { MaintenanceAnswerTextMaxAggregateInputObjectSchema } from './objects/MaintenanceAnswerTextMaxAggregateInput.schema'

export const MaintenanceAnswerTextAggregateSchema = z.object({ orderBy: z.union([MaintenanceAnswerTextOrderByWithRelationInputObjectSchema, MaintenanceAnswerTextOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceAnswerTextWhereInputObjectSchema.optional(), cursor: MaintenanceAnswerTextWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), _count: z.union([ z.literal(true), MaintenanceAnswerTextCountAggregateInputObjectSchema ]).optional(), _min: MaintenanceAnswerTextMinAggregateInputObjectSchema.optional(), _max: MaintenanceAnswerTextMaxAggregateInputObjectSchema.optional() })