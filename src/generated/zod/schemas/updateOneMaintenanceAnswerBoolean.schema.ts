import { z } from 'zod';
import { MaintenanceAnswerBooleanSelectObjectSchema } from './objects/MaintenanceAnswerBooleanSelect.schema';
import { MaintenanceAnswerBooleanIncludeObjectSchema } from './objects/MaintenanceAnswerBooleanInclude.schema';
import { MaintenanceAnswerBooleanUpdateInputObjectSchema } from './objects/MaintenanceAnswerBooleanUpdateInput.schema';
import { MaintenanceAnswerBooleanUncheckedUpdateInputObjectSchema } from './objects/MaintenanceAnswerBooleanUncheckedUpdateInput.schema';
import { MaintenanceAnswerBooleanWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerBooleanWhereUniqueInput.schema'

export const MaintenanceAnswerBooleanUpdateOneSchema = z.object({ select: MaintenanceAnswerBooleanSelectObjectSchema.optional(), include: MaintenanceAnswerBooleanIncludeObjectSchema.optional(), data: z.union([MaintenanceAnswerBooleanUpdateInputObjectSchema, MaintenanceAnswerBooleanUncheckedUpdateInputObjectSchema]), where: MaintenanceAnswerBooleanWhereUniqueInputObjectSchema  })