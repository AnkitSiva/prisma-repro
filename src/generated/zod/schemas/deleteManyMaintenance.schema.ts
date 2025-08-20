import { z } from 'zod';
import { MaintenanceWhereInputObjectSchema } from './objects/MaintenanceWhereInput.schema'

export const MaintenanceDeleteManySchema = z.object({ where: MaintenanceWhereInputObjectSchema.optional()  })