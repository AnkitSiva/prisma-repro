import { z } from 'zod';
import { MaintenanceProtocolSelectObjectSchema } from './objects/MaintenanceProtocolSelect.schema';
import { MaintenanceProtocolCreateManyInputObjectSchema } from './objects/MaintenanceProtocolCreateManyInput.schema'

export const MaintenanceProtocolCreateManyAndReturnSchema = z.object({ select: MaintenanceProtocolSelectObjectSchema.optional(), data: z.union([ MaintenanceProtocolCreateManyInputObjectSchema, z.array(MaintenanceProtocolCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() }).strict()