import { z } from 'zod';
import { MaintenanceAnswerDateWhereInputObjectSchema } from './objects/MaintenanceAnswerDateWhereInput.schema';
import { MaintenanceAnswerDateOrderByWithAggregationInputObjectSchema } from './objects/MaintenanceAnswerDateOrderByWithAggregationInput.schema';
import { MaintenanceAnswerDateScalarWhereWithAggregatesInputObjectSchema } from './objects/MaintenanceAnswerDateScalarWhereWithAggregatesInput.schema';
import { MaintenanceAnswerDateScalarFieldEnumSchema } from './enums/MaintenanceAnswerDateScalarFieldEnum.schema';
import { MaintenanceAnswerDateCountAggregateInputObjectSchema } from './objects/MaintenanceAnswerDateCountAggregateInput.schema';
import { MaintenanceAnswerDateMinAggregateInputObjectSchema } from './objects/MaintenanceAnswerDateMinAggregateInput.schema';
import { MaintenanceAnswerDateMaxAggregateInputObjectSchema } from './objects/MaintenanceAnswerDateMaxAggregateInput.schema'

export const MaintenanceAnswerDateGroupBySchema = z.object({ where: MaintenanceAnswerDateWhereInputObjectSchema.optional(), orderBy: z.union([MaintenanceAnswerDateOrderByWithAggregationInputObjectSchema, MaintenanceAnswerDateOrderByWithAggregationInputObjectSchema.array()]).optional(), having: MaintenanceAnswerDateScalarWhereWithAggregatesInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), by: z.array(MaintenanceAnswerDateScalarFieldEnumSchema), _count: z.union([ z.literal(true), MaintenanceAnswerDateCountAggregateInputObjectSchema ]).optional(), _min: MaintenanceAnswerDateMinAggregateInputObjectSchema.optional(), _max: MaintenanceAnswerDateMaxAggregateInputObjectSchema.optional() })