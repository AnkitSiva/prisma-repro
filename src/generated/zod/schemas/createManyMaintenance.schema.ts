import { z } from 'zod';
import { MaintenanceCreateManyInputObjectSchema } from './objects/MaintenanceCreateManyInput.schema'

export const MaintenanceCreateManySchema = z.object({ data: z.union([ MaintenanceCreateManyInputObjectSchema, z.array(MaintenanceCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() })