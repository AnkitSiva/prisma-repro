import { z } from 'zod';
import { MaintenanceSelectObjectSchema } from './objects/MaintenanceSelect.schema';
import { MaintenanceCreateManyInputObjectSchema } from './objects/MaintenanceCreateManyInput.schema'

export const MaintenanceCreateManyAndReturnSchema = z.object({ select: MaintenanceSelectObjectSchema.optional(), data: z.union([ MaintenanceCreateManyInputObjectSchema, z.array(MaintenanceCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() }).strict()