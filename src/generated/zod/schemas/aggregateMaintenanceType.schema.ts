import { z } from 'zod';
import { MaintenanceTypeOrderByWithRelationInputObjectSchema } from './objects/MaintenanceTypeOrderByWithRelationInput.schema';
import { MaintenanceTypeWhereInputObjectSchema } from './objects/MaintenanceTypeWhereInput.schema';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './objects/MaintenanceTypeWhereUniqueInput.schema';
import { MaintenanceTypeCountAggregateInputObjectSchema } from './objects/MaintenanceTypeCountAggregateInput.schema';
import { MaintenanceTypeMinAggregateInputObjectSchema } from './objects/MaintenanceTypeMinAggregateInput.schema';
import { MaintenanceTypeMaxAggregateInputObjectSchema } from './objects/MaintenanceTypeMaxAggregateInput.schema';
import { MaintenanceTypeAvgAggregateInputObjectSchema } from './objects/MaintenanceTypeAvgAggregateInput.schema';
import { MaintenanceTypeSumAggregateInputObjectSchema } from './objects/MaintenanceTypeSumAggregateInput.schema'

export const MaintenanceTypeAggregateSchema = z.object({ orderBy: z.union([MaintenanceTypeOrderByWithRelationInputObjectSchema, MaintenanceTypeOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceTypeWhereInputObjectSchema.optional(), cursor: MaintenanceTypeWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), _count: z.union([ z.literal(true), MaintenanceTypeCountAggregateInputObjectSchema ]).optional(), _min: MaintenanceTypeMinAggregateInputObjectSchema.optional(), _max: MaintenanceTypeMaxAggregateInputObjectSchema.optional(), _avg: MaintenanceTypeAvgAggregateInputObjectSchema.optional(), _sum: MaintenanceTypeSumAggregateInputObjectSchema.optional() })