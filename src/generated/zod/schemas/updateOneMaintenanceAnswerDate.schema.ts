import { z } from 'zod';
import { MaintenanceAnswerDateSelectObjectSchema } from './objects/MaintenanceAnswerDateSelect.schema';
import { MaintenanceAnswerDateIncludeObjectSchema } from './objects/MaintenanceAnswerDateInclude.schema';
import { MaintenanceAnswerDateUpdateInputObjectSchema } from './objects/MaintenanceAnswerDateUpdateInput.schema';
import { MaintenanceAnswerDateUncheckedUpdateInputObjectSchema } from './objects/MaintenanceAnswerDateUncheckedUpdateInput.schema';
import { MaintenanceAnswerDateWhereUniqueInputObjectSchema } from './objects/MaintenanceAnswerDateWhereUniqueInput.schema'

export const MaintenanceAnswerDateUpdateOneSchema = z.object({ select: MaintenanceAnswerDateSelectObjectSchema.optional(), include: MaintenanceAnswerDateIncludeObjectSchema.optional(), data: z.union([MaintenanceAnswerDateUpdateInputObjectSchema, MaintenanceAnswerDateUncheckedUpdateInputObjectSchema]), where: MaintenanceAnswerDateWhereUniqueInputObjectSchema  })