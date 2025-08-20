import { z } from 'zod';
import { MaintenanceAnswerDateWhereInputObjectSchema } from './objects/MaintenanceAnswerDateWhereInput.schema'

export const MaintenanceAnswerDateDeleteManySchema = z.object({ where: MaintenanceAnswerDateWhereInputObjectSchema.optional()  })