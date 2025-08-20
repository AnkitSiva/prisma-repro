import { z } from 'zod';
import { MaintenanceProtocolOrderByWithRelationInputObjectSchema } from './objects/MaintenanceProtocolOrderByWithRelationInput.schema';
import { MaintenanceProtocolWhereInputObjectSchema } from './objects/MaintenanceProtocolWhereInput.schema';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './objects/MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolCountAggregateInputObjectSchema } from './objects/MaintenanceProtocolCountAggregateInput.schema';
import { MaintenanceProtocolMinAggregateInputObjectSchema } from './objects/MaintenanceProtocolMinAggregateInput.schema';
import { MaintenanceProtocolMaxAggregateInputObjectSchema } from './objects/MaintenanceProtocolMaxAggregateInput.schema';
import { MaintenanceProtocolAvgAggregateInputObjectSchema } from './objects/MaintenanceProtocolAvgAggregateInput.schema';
import { MaintenanceProtocolSumAggregateInputObjectSchema } from './objects/MaintenanceProtocolSumAggregateInput.schema'

export const MaintenanceProtocolAggregateSchema = z.object({ orderBy: z.union([MaintenanceProtocolOrderByWithRelationInputObjectSchema, MaintenanceProtocolOrderByWithRelationInputObjectSchema.array()]).optional(), where: MaintenanceProtocolWhereInputObjectSchema.optional(), cursor: MaintenanceProtocolWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), _count: z.union([ z.literal(true), MaintenanceProtocolCountAggregateInputObjectSchema ]).optional(), _min: MaintenanceProtocolMinAggregateInputObjectSchema.optional(), _max: MaintenanceProtocolMaxAggregateInputObjectSchema.optional(), _avg: MaintenanceProtocolAvgAggregateInputObjectSchema.optional(), _sum: MaintenanceProtocolSumAggregateInputObjectSchema.optional() })