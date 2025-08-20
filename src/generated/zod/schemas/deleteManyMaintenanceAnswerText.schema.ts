import { z } from 'zod';
import { MaintenanceAnswerTextWhereInputObjectSchema } from './objects/MaintenanceAnswerTextWhereInput.schema'

export const MaintenanceAnswerTextDeleteManySchema = z.object({ where: MaintenanceAnswerTextWhereInputObjectSchema.optional()  })