import { z } from 'zod';
import { MaintenanceProtocolUpdateManyMutationInputObjectSchema } from './objects/MaintenanceProtocolUpdateManyMutationInput.schema';
import { MaintenanceProtocolWhereInputObjectSchema } from './objects/MaintenanceProtocolWhereInput.schema'

export const MaintenanceProtocolUpdateManySchema = z.object({ data: MaintenanceProtocolUpdateManyMutationInputObjectSchema, where: MaintenanceProtocolWhereInputObjectSchema.optional()  })