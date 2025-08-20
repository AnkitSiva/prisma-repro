import { z } from 'zod';
import { MaintenanceTypeWhereInputObjectSchema } from './objects/MaintenanceTypeWhereInput.schema';
import { MaintenanceTypeOrderByWithAggregationInputObjectSchema } from './objects/MaintenanceTypeOrderByWithAggregationInput.schema';
import { MaintenanceTypeScalarWhereWithAggregatesInputObjectSchema } from './objects/MaintenanceTypeScalarWhereWithAggregatesInput.schema';
import { MaintenanceTypeScalarFieldEnumSchema } from './enums/MaintenanceTypeScalarFieldEnum.schema';
import { MaintenanceTypeCountAggregateInputObjectSchema } from './objects/MaintenanceTypeCountAggregateInput.schema';
import { MaintenanceTypeMinAggregateInputObjectSchema } from './objects/MaintenanceTypeMinAggregateInput.schema';
import { MaintenanceTypeMaxAggregateInputObjectSchema } from './objects/MaintenanceTypeMaxAggregateInput.schema'

export const MaintenanceTypeGroupBySchema = z.object({ where: MaintenanceTypeWhereInputObjectSchema.optional(), orderBy: z.union([MaintenanceTypeOrderByWithAggregationInputObjectSchema, MaintenanceTypeOrderByWithAggregationInputObjectSchema.array()]).optional(), having: MaintenanceTypeScalarWhereWithAggregatesInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), by: z.array(MaintenanceTypeScalarFieldEnumSchema), _count: z.union([ z.literal(true), MaintenanceTypeCountAggregateInputObjectSchema ]).optional(), _min: MaintenanceTypeMinAggregateInputObjectSchema.optional(), _max: MaintenanceTypeMaxAggregateInputObjectSchema.optional() })