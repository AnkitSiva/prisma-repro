import { z } from 'zod';
import { MaintenanceQuestionWhereInputObjectSchema } from './objects/MaintenanceQuestionWhereInput.schema'

export const MaintenanceQuestionDeleteManySchema = z.object({ where: MaintenanceQuestionWhereInputObjectSchema.optional()  })