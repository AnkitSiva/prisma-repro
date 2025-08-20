import { z } from 'zod';
import { MaintenanceTypeSelectObjectSchema } from './objects/MaintenanceTypeSelect.schema';
import { MaintenanceTypeCreateManyInputObjectSchema } from './objects/MaintenanceTypeCreateManyInput.schema'

export const MaintenanceTypeCreateManyAndReturnSchema = z.object({ select: MaintenanceTypeSelectObjectSchema.optional(), data: z.union([ MaintenanceTypeCreateManyInputObjectSchema, z.array(MaintenanceTypeCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() }).strict()