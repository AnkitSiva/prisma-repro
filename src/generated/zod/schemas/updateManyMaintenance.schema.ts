import { z } from 'zod';
import { MaintenanceUpdateManyMutationInputObjectSchema } from './objects/MaintenanceUpdateManyMutationInput.schema';
import { MaintenanceWhereInputObjectSchema } from './objects/MaintenanceWhereInput.schema'

export const MaintenanceUpdateManySchema = z.object({ data: MaintenanceUpdateManyMutationInputObjectSchema, where: MaintenanceWhereInputObjectSchema.optional()  })