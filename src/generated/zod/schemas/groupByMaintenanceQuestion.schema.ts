import { z } from 'zod';
import { MaintenanceQuestionWhereInputObjectSchema } from './objects/MaintenanceQuestionWhereInput.schema';
import { MaintenanceQuestionOrderByWithAggregationInputObjectSchema } from './objects/MaintenanceQuestionOrderByWithAggregationInput.schema';
import { MaintenanceQuestionScalarWhereWithAggregatesInputObjectSchema } from './objects/MaintenanceQuestionScalarWhereWithAggregatesInput.schema';
import { MaintenanceQuestionScalarFieldEnumSchema } from './enums/MaintenanceQuestionScalarFieldEnum.schema';
import { MaintenanceQuestionCountAggregateInputObjectSchema } from './objects/MaintenanceQuestionCountAggregateInput.schema';
import { MaintenanceQuestionMinAggregateInputObjectSchema } from './objects/MaintenanceQuestionMinAggregateInput.schema';
import { MaintenanceQuestionMaxAggregateInputObjectSchema } from './objects/MaintenanceQuestionMaxAggregateInput.schema'

export const MaintenanceQuestionGroupBySchema = z.object({ where: MaintenanceQuestionWhereInputObjectSchema.optional(), orderBy: z.union([MaintenanceQuestionOrderByWithAggregationInputObjectSchema, MaintenanceQuestionOrderByWithAggregationInputObjectSchema.array()]).optional(), having: MaintenanceQuestionScalarWhereWithAggregatesInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), by: z.array(MaintenanceQuestionScalarFieldEnumSchema), _count: z.union([ z.literal(true), MaintenanceQuestionCountAggregateInputObjectSchema ]).optional(), _min: MaintenanceQuestionMinAggregateInputObjectSchema.optional(), _max: MaintenanceQuestionMaxAggregateInputObjectSchema.optional() })