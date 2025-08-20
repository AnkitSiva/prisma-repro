import { z } from 'zod';
import { MaintenanceTypeWhereInputObjectSchema } from './objects/MaintenanceTypeWhereInput.schema'

export const MaintenanceTypeDeleteManySchema = z.object({ where: MaintenanceTypeWhereInputObjectSchema.optional()  })