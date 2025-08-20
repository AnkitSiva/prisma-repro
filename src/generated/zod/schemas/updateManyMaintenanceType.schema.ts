import { z } from 'zod';
import { MaintenanceTypeUpdateManyMutationInputObjectSchema } from './objects/MaintenanceTypeUpdateManyMutationInput.schema';
import { MaintenanceTypeWhereInputObjectSchema } from './objects/MaintenanceTypeWhereInput.schema'

export const MaintenanceTypeUpdateManySchema = z.object({ data: MaintenanceTypeUpdateManyMutationInputObjectSchema, where: MaintenanceTypeWhereInputObjectSchema.optional()  })