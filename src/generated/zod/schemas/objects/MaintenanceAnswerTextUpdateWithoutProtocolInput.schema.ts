import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { MaintenanceQuestionUpdateOneRequiredWithoutTextAnswersNestedInputObjectSchema } from './MaintenanceQuestionUpdateOneRequiredWithoutTextAnswersNestedInput.schema'

export const MaintenanceAnswerTextUpdateWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUpdateWithoutProtocolInput, Prisma.MaintenanceAnswerTextUpdateWithoutProtocolInput> = z.object({
  value: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  question: z.lazy(() => MaintenanceQuestionUpdateOneRequiredWithoutTextAnswersNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceAnswerTextUpdateWithoutProtocolInputObjectZodSchema = z.object({
  value: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  question: z.lazy(() => MaintenanceQuestionUpdateOneRequiredWithoutTextAnswersNestedInputObjectSchema).optional()
}).strict();
