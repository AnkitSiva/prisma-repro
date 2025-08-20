import { z } from 'zod';
import { MaintenanceAnswerBooleanUpdateManyMutationInputObjectSchema } from './objects/MaintenanceAnswerBooleanUpdateManyMutationInput.schema';
import { MaintenanceAnswerBooleanWhereInputObjectSchema } from './objects/MaintenanceAnswerBooleanWhereInput.schema'

export const MaintenanceAnswerBooleanUpdateManySchema = z.object({ data: MaintenanceAnswerBooleanUpdateManyMutationInputObjectSchema, where: MaintenanceAnswerBooleanWhereInputObjectSchema.optional()  })