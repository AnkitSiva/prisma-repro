import { z } from 'zod';
import { MaintenanceAnswerDateUpdateManyMutationInputObjectSchema } from './objects/MaintenanceAnswerDateUpdateManyMutationInput.schema';
import { MaintenanceAnswerDateWhereInputObjectSchema } from './objects/MaintenanceAnswerDateWhereInput.schema'

export const MaintenanceAnswerDateUpdateManySchema = z.object({ data: MaintenanceAnswerDateUpdateManyMutationInputObjectSchema, where: MaintenanceAnswerDateWhereInputObjectSchema.optional()  })