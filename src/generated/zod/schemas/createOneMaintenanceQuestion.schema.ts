import { z } from 'zod';
import { MaintenanceQuestionSelectObjectSchema } from './objects/MaintenanceQuestionSelect.schema';
import { MaintenanceQuestionIncludeObjectSchema } from './objects/MaintenanceQuestionInclude.schema';
import { MaintenanceQuestionCreateInputObjectSchema } from './objects/MaintenanceQuestionCreateInput.schema';
import { MaintenanceQuestionUncheckedCreateInputObjectSchema } from './objects/MaintenanceQuestionUncheckedCreateInput.schema'

export const MaintenanceQuestionCreateOneSchema = z.object({ select: MaintenanceQuestionSelectObjectSchema.optional(), include: MaintenanceQuestionIncludeObjectSchema.optional(), data: z.union([MaintenanceQuestionCreateInputObjectSchema, MaintenanceQuestionUncheckedCreateInputObjectSchema])  })