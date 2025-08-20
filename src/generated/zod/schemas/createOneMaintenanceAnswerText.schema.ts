import { z } from 'zod';
import { MaintenanceAnswerTextSelectObjectSchema } from './objects/MaintenanceAnswerTextSelect.schema';
import { MaintenanceAnswerTextIncludeObjectSchema } from './objects/MaintenanceAnswerTextInclude.schema';
import { MaintenanceAnswerTextCreateInputObjectSchema } from './objects/MaintenanceAnswerTextCreateInput.schema';
import { MaintenanceAnswerTextUncheckedCreateInputObjectSchema } from './objects/MaintenanceAnswerTextUncheckedCreateInput.schema'

export const MaintenanceAnswerTextCreateOneSchema = z.object({ select: MaintenanceAnswerTextSelectObjectSchema.optional(), include: MaintenanceAnswerTextIncludeObjectSchema.optional(), data: z.union([MaintenanceAnswerTextCreateInputObjectSchema, MaintenanceAnswerTextUncheckedCreateInputObjectSchema])  })