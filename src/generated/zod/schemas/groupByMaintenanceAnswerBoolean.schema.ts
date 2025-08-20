import { z } from 'zod';
import { MaintenanceAnswerBooleanWhereInputObjectSchema } from './objects/MaintenanceAnswerBooleanWhereInput.schema';
import { MaintenanceAnswerBooleanOrderByWithAggregationInputObjectSchema } from './objects/MaintenanceAnswerBooleanOrderByWithAggregationInput.schema';
import { MaintenanceAnswerBooleanScalarWhereWithAggregatesInputObjectSchema } from './objects/MaintenanceAnswerBooleanScalarWhereWithAggregatesInput.schema';
import { MaintenanceAnswerBooleanScalarFieldEnumSchema } from './enums/MaintenanceAnswerBooleanScalarFieldEnum.schema';
import { MaintenanceAnswerBooleanCountAggregateInputObjectSchema } from './objects/MaintenanceAnswerBooleanCountAggregateInput.schema';
import { MaintenanceAnswerBooleanMinAggregateInputObjectSchema } from './objects/MaintenanceAnswerBooleanMinAggregateInput.schema';
import { MaintenanceAnswerBooleanMaxAggregateInputObjectSchema } from './objects/MaintenanceAnswerBooleanMaxAggregateInput.schema'

export const MaintenanceAnswerBooleanGroupBySchema = z.object({ where: MaintenanceAnswerBooleanWhereInputObjectSchema.optional(), orderBy: z.union([MaintenanceAnswerBooleanOrderByWithAggregationInputObjectSchema, MaintenanceAnswerBooleanOrderByWithAggregationInputObjectSchema.array()]).optional(), having: MaintenanceAnswerBooleanScalarWhereWithAggregatesInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), by: z.array(MaintenanceAnswerBooleanScalarFieldEnumSchema), _count: z.union([ z.literal(true), MaintenanceAnswerBooleanCountAggregateInputObjectSchema ]).optional(), _min: MaintenanceAnswerBooleanMinAggregateInputObjectSchema.optional(), _max: MaintenanceAnswerBooleanMaxAggregateInputObjectSchema.optional() })