import { z } from 'zod';
import { MaintenanceProtocolWhereInputObjectSchema } from './objects/MaintenanceProtocolWhereInput.schema';
import { MaintenanceProtocolOrderByWithAggregationInputObjectSchema } from './objects/MaintenanceProtocolOrderByWithAggregationInput.schema';
import { MaintenanceProtocolScalarWhereWithAggregatesInputObjectSchema } from './objects/MaintenanceProtocolScalarWhereWithAggregatesInput.schema';
import { MaintenanceProtocolScalarFieldEnumSchema } from './enums/MaintenanceProtocolScalarFieldEnum.schema';
import { MaintenanceProtocolCountAggregateInputObjectSchema } from './objects/MaintenanceProtocolCountAggregateInput.schema';
import { MaintenanceProtocolMinAggregateInputObjectSchema } from './objects/MaintenanceProtocolMinAggregateInput.schema';
import { MaintenanceProtocolMaxAggregateInputObjectSchema } from './objects/MaintenanceProtocolMaxAggregateInput.schema'

export const MaintenanceProtocolGroupBySchema = z.object({ where: MaintenanceProtocolWhereInputObjectSchema.optional(), orderBy: z.union([MaintenanceProtocolOrderByWithAggregationInputObjectSchema, MaintenanceProtocolOrderByWithAggregationInputObjectSchema.array()]).optional(), having: MaintenanceProtocolScalarWhereWithAggregatesInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), by: z.array(MaintenanceProtocolScalarFieldEnumSchema), _count: z.union([ z.literal(true), MaintenanceProtocolCountAggregateInputObjectSchema ]).optional(), _min: MaintenanceProtocolMinAggregateInputObjectSchema.optional(), _max: MaintenanceProtocolMaxAggregateInputObjectSchema.optional() })