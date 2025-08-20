import { z } from 'zod';
import { MaintenanceWhereInputObjectSchema } from './objects/MaintenanceWhereInput.schema';
import { MaintenanceOrderByWithAggregationInputObjectSchema } from './objects/MaintenanceOrderByWithAggregationInput.schema';
import { MaintenanceScalarWhereWithAggregatesInputObjectSchema } from './objects/MaintenanceScalarWhereWithAggregatesInput.schema';
import { MaintenanceScalarFieldEnumSchema } from './enums/MaintenanceScalarFieldEnum.schema';
import { MaintenanceCountAggregateInputObjectSchema } from './objects/MaintenanceCountAggregateInput.schema';
import { MaintenanceMinAggregateInputObjectSchema } from './objects/MaintenanceMinAggregateInput.schema';
import { MaintenanceMaxAggregateInputObjectSchema } from './objects/MaintenanceMaxAggregateInput.schema'

export const MaintenanceGroupBySchema = z.object({ where: MaintenanceWhereInputObjectSchema.optional(), orderBy: z.union([MaintenanceOrderByWithAggregationInputObjectSchema, MaintenanceOrderByWithAggregationInputObjectSchema.array()]).optional(), having: MaintenanceScalarWhereWithAggregatesInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), by: z.array(MaintenanceScalarFieldEnumSchema), _count: z.union([ z.literal(true), MaintenanceCountAggregateInputObjectSchema ]).optional(), _min: MaintenanceMinAggregateInputObjectSchema.optional(), _max: MaintenanceMaxAggregateInputObjectSchema.optional() })