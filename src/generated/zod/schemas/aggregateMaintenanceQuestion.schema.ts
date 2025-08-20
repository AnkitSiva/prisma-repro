import { z } from 'zod';
import { MaintenanceQuestionOrderByWithRelationInputObjectSchema } from './objects/MaintenanceQuestionOrderByWithRelationInput.schema';
import { MaintenanceQuestionWhereInputObjectSchema } from './objects/MaintenanceQuestionWhereInput.schema';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './objects/MaintenanceQuestionWhereUniqueInput.schema';
import { MaintenanceQuestionCountAggregateInputObjectSchema } from './objects/MaintenanceQuestionCountAggregateInput.schema';
import { MaintenanceQuestionMinAggregateInputObjectSchema } from './objects/MaintenanceQuestionMinAggregateInput.schema';
import { MaintenanceQuestionMaxAggregateInputObjectSchema } from './objects/MaintenanceQuestionMaxAggregateInput.schema';
import { MaintenanceQuestionAvgAggregateInputObjectSchema } from './objects/MaintenanceQuestionAvgAggregateInput.schema';
import { MaintenanceQuestionSumAggregateInputObjectSchema } from './objects/MaintenanceQuestionSumAggregateInput.schema'

export const MaintenanceQuestionAggregateSchema = z.object({ orderBy: z.union([MaintenanceQuestionOrderByWithRelationInputObjectSchema, MaintenanceQuestionOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceQuestionWhereInputObjectSchema.optional(), cursor: MaintenanceQuestionWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), _count: z.union([ z.literal(true), MaintenanceQuestionCountAggregateInputObjectSchema ]).optional(), _min: MaintenanceQuestionMinAggregateInputObjectSchema.optional(), _max: MaintenanceQuestionMaxAggregateInputObjectSchema.optional(), _avg: MaintenanceQuestionAvgAggregateInputObjectSchema.optional(), _sum: MaintenanceQuestionSumAggregateInputObjectSchema.optional() })