import { z } from 'zod';
import { MaintenanceOrderByWithRelationInputObjectSchema } from './objects/MaintenanceOrderByWithRelationInput.schema';
import { MaintenanceWhereInputObjectSchema } from './objects/MaintenanceWhereInput.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './objects/MaintenanceWhereUniqueInput.schema';
import { MaintenanceCountAggregateInputObjectSchema } from './objects/MaintenanceCountAggregateInput.schema';
import { MaintenanceMinAggregateInputObjectSchema } from './objects/MaintenanceMinAggregateInput.schema';
import { MaintenanceMaxAggregateInputObjectSchema } from './objects/MaintenanceMaxAggregateInput.schema'

export const MaintenanceAggregateSchema = z.object({ orderBy: z.union([MaintenanceOrderByWithRelationInputObjectSchema, MaintenanceOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceWhereInputObjectSchema.optional(), cursor: MaintenanceWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), _count: z.union([ z.literal(true), MaintenanceCountAggregateInputObjectSchema ]).optional(), _min: MaintenanceMinAggregateInputObjectSchema.optional(), _max: MaintenanceMaxAggregateInputObjectSchema.optional() })