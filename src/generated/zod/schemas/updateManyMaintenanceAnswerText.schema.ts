import { z } from 'zod';
import { MaintenanceAnswerTextUpdateManyMutationInputObjectSchema } from './objects/MaintenanceAnswerTextUpdateManyMutationInput.schema';
import { MaintenanceAnswerTextWhereInputObjectSchema } from './objects/MaintenanceAnswerTextWhereInput.schema'

export const MaintenanceAnswerTextUpdateManySchema = z.object({ data: MaintenanceAnswerTextUpdateManyMutationInputObjectSchema, where: MaintenanceAnswerTextWhereInputObjectSchema.optional()  })