import { z } from 'zod';
import { MaintenanceProtocolCreateManyInputObjectSchema } from './objects/MaintenanceProtocolCreateManyInput.schema'

export const MaintenanceProtocolCreateManySchema = z.object({ data: z.union([ MaintenanceProtocolCreateManyInputObjectSchema, z.array(MaintenanceProtocolCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() })