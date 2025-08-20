import { z } from 'zod';
import { MaintenanceAnswerBooleanSelectObjectSchema } from './objects/MaintenanceAnswerBooleanSelect.schema';
import { MaintenanceAnswerBooleanIncludeObjectSchema } from './objects/MaintenanceAnswerBooleanInclude.schema';
import { MaintenanceAnswerBooleanCreateInputObjectSchema } from './objects/MaintenanceAnswerBooleanCreateInput.schema';
import { MaintenanceAnswerBooleanUncheckedCreateInputObjectSchema } from './objects/MaintenanceAnswerBooleanUncheckedCreateInput.schema'

export const MaintenanceAnswerBooleanCreateOneSchema = z.object({ select: MaintenanceAnswerBooleanSelectObjectSchema.optional(), include: MaintenanceAnswerBooleanIncludeObjectSchema.optional(), data: z.union([MaintenanceAnswerBooleanCreateInputObjectSchema, MaintenanceAnswerBooleanUncheckedCreateInputObjectSchema])  })