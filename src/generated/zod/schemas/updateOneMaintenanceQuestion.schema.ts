import { z } from 'zod';
import { MaintenanceQuestionSelectObjectSchema } from './objects/MaintenanceQuestionSelect.schema';
import { MaintenanceQuestionIncludeObjectSchema } from './objects/MaintenanceQuestionInclude.schema';
import { MaintenanceQuestionUpdateInputObjectSchema } from './objects/MaintenanceQuestionUpdateInput.schema';
import { MaintenanceQuestionUncheckedUpdateInputObjectSchema } from './objects/MaintenanceQuestionUncheckedUpdateInput.schema';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './objects/MaintenanceQuestionWhereUniqueInput.schema'

export const MaintenanceQuestionUpdateOneSchema = z.object({ select: MaintenanceQuestionSelectObjectSchema.optional(), include: MaintenanceQuestionIncludeObjectSchema.optional(), data: z.union([MaintenanceQuestionUpdateInputObjectSchema, MaintenanceQuestionUncheckedUpdateInputObjectSchema]), where: MaintenanceQuestionWhereUniqueInputObjectSchema  })