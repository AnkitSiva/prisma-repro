import { z } from 'zod';
import { MaintenanceAnswerDateSelectObjectSchema } from './objects/MaintenanceAnswerDateSelect.schema';
import { MaintenanceAnswerDateIncludeObjectSchema } from './objects/MaintenanceAnswerDateInclude.schema';
import { MaintenanceAnswerDateCreateInputObjectSchema } from './objects/MaintenanceAnswerDateCreateInput.schema';
import { MaintenanceAnswerDateUncheckedCreateInputObjectSchema } from './objects/MaintenanceAnswerDateUncheckedCreateInput.schema'

export const MaintenanceAnswerDateCreateOneSchema = z.object({ select: MaintenanceAnswerDateSelectObjectSchema.optional(), include: MaintenanceAnswerDateIncludeObjectSchema.optional(), data: z.union([MaintenanceAnswerDateCreateInputObjectSchema, MaintenanceAnswerDateUncheckedCreateInputObjectSchema])  })