import { z } from 'zod';
import { MaintenanceTypeCreateManyInputObjectSchema } from './objects/MaintenanceTypeCreateManyInput.schema'

export const MaintenanceTypeCreateManySchema = z.object({ data: z.union([ MaintenanceTypeCreateManyInputObjectSchema, z.array(MaintenanceTypeCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() })