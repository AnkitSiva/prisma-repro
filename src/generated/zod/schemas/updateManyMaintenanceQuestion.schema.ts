import { z } from 'zod';
import { MaintenanceQuestionUpdateManyMutationInputObjectSchema } from './objects/MaintenanceQuestionUpdateManyMutationInput.schema';
import { MaintenanceQuestionWhereInputObjectSchema } from './objects/MaintenanceQuestionWhereInput.schema'

export const MaintenanceQuestionUpdateManySchema = z.object({ data: MaintenanceQuestionUpdateManyMutationInputObjectSchema, where: MaintenanceQuestionWhereInputObjectSchema.optional()  })