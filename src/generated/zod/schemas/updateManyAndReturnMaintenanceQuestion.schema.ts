import { z } from 'zod';
import { MaintenanceQuestionSelectObjectSchema } from './objects/MaintenanceQuestionSelect.schema';
import { MaintenanceQuestionUpdateManyMutationInputObjectSchema } from './objects/MaintenanceQuestionUpdateManyMutationInput.schema';
import { MaintenanceQuestionWhereInputObjectSchema } from './objects/MaintenanceQuestionWhereInput.schema'

export const MaintenanceQuestionUpdateManyAndReturnSchema = z.object({ select: MaintenanceQuestionSelectObjectSchema.optional(), data: MaintenanceQuestionUpdateManyMutationInputObjectSchema, where: MaintenanceQuestionWhereInputObjectSchema.optional()  }).strict()