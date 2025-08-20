import { z } from 'zod';
import { MaintenanceAnswerBooleanWhereInputObjectSchema } from './objects/MaintenanceAnswerBooleanWhereInput.schema'

export const MaintenanceAnswerBooleanDeleteManySchema = z.object({ where: MaintenanceAnswerBooleanWhereInputObjectSchema.optional()  })