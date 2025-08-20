import { z } from 'zod';
import { MaintenanceAnswerTextWhereInputObjectSchema } from './objects/MaintenanceAnswerTextWhereInput.schema';
import { MaintenanceAnswerTextOrderByWithAggregationInputObjectSchema } from './objects/MaintenanceAnswerTextOrderByWithAggregationInput.schema';
import { MaintenanceAnswerTextScalarWhereWithAggregatesInputObjectSchema } from './objects/MaintenanceAnswerTextScalarWhereWithAggregatesInput.schema';
import { MaintenanceAnswerTextScalarFieldEnumSchema } from './enums/MaintenanceAnswerTextScalarFieldEnum.schema';
import { MaintenanceAnswerTextCountAggregateInputObjectSchema } from './objects/MaintenanceAnswerTextCountAggregateInput.schema';
import { MaintenanceAnswerTextMinAggregateInputObjectSchema } from './objects/MaintenanceAnswerTextMinAggregateInput.schema';
import { MaintenanceAnswerTextMaxAggregateInputObjectSchema } from './objects/MaintenanceAnswerTextMaxAggregateInput.schema'

export const MaintenanceAnswerTextGroupBySchema = z.object({ where: MaintenanceAnswerTextWhereInputObjectSchema.optional(), orderBy: z.union([MaintenanceAnswerTextOrderByWithAggregationInputObjectSchema, MaintenanceAnswerTextOrderByWithAggregationInputObjectSchema.array()]).optional(), having: MaintenanceAnswerTextScalarWhereWithAggregatesInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), by: z.array(MaintenanceAnswerTextScalarFieldEnumSchema), _count: z.union([ z.literal(true), MaintenanceAnswerTextCountAggregateInputObjectSchema ]).optional(), _min: MaintenanceAnswerTextMinAggregateInputObjectSchema.optional(), _max: MaintenanceAnswerTextMaxAggregateInputObjectSchema.optional() })