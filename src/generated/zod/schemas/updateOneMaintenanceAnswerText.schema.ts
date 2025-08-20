import { z } from 'zod';
import { MaintenanceAnswerTextSelectObjectSchema } from './objects/MaintenanceAnswerTextSelect.schema';
import { MaintenanceAnswerTextIncludeObjectSchema } from './objects/MaintenanceAnswerTextInclude.schema';
import { MaintenanceAnswerTextUpdateInputObjectSchema } from './objects/MaintenanceAnswerTextUpdateInput.schema';
import { MaintenanceAnswerTextUncheckedUpdateInputObjectSchema } from './objects/MaintenanceAnswerTextUncheckedUpdateInput.schema';
import { MaintenanceAnswerTextWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerTextWhereUniqueInput.schema'

export const MaintenanceAnswerTextUpdateOneSchema = z.object({ select: MaintenanceAnswerTextSelectObjectSchema.optional(), include: MaintenanceAnswerTextIncludeObjectSchema.optional(), data: z.union([MaintenanceAnswerTextUpdateInputObjectSchema, MaintenanceAnswerTextUncheckedUpdateInputObjectSchema]), where: MaintenanceAnswerTextWhereUniqueInputObjectSchema  })