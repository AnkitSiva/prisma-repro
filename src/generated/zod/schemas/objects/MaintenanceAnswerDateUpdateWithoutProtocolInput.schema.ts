import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { MaintenanceQuestionUpdateOneRequiredWithoutDateAnswersNestedInputObjectSchema } from './MaintenanceQuestionUpdateOneRequiredWithoutDateAnswersNestedInput.schema'

export const MaintenanceAnswerDateUpdateWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUpdateWithoutProtocolInput, Prisma.MaintenanceAnswerDateUpdateWithoutProtocolInput> = z.object({
  value: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  question: z.lazy(() => MaintenanceQuestionUpdateOneRequiredWithoutDateAnswersNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceAnswerDateUpdateWithoutProtocolInputObjectZodSchema = z.object({
  value: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  question: z.lazy(() => MaintenanceQuestionUpdateOneRequiredWithoutDateAnswersNestedInputObjectSchema).optional()
}).strict();
