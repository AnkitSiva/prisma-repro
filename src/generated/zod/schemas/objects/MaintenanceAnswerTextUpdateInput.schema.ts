import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { MaintenanceProtocolUpdateOneRequiredWithoutTextAnswersNestedInputObjectSchema } from './MaintenanceProtocolUpdateOneRequiredWithoutTextAnswersNestedInput.schema';
import { MaintenanceQuestionUpdateOneRequiredWithoutTextAnswersNestedInputObjectSchema } from './MaintenanceQuestionUpdateOneRequiredWithoutTextAnswersNestedInput.schema'

export const MaintenanceAnswerTextUpdateInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUpdateInput, Prisma.MaintenanceAnswerTextUpdateInput> = z.object({
  value: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  protocol: z.lazy(() => MaintenanceProtocolUpdateOneRequiredWithoutTextAnswersNestedInputObjectSchema).optional(),
  question: z.lazy(() => MaintenanceQuestionUpdateOneRequiredWithoutTextAnswersNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceAnswerTextUpdateInputObjectZodSchema = z.object({
  value: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  protocol: z.lazy(() => MaintenanceProtocolUpdateOneRequiredWithoutTextAnswersNestedInputObjectSchema).optional(),
  question: z.lazy(() => MaintenanceQuestionUpdateOneRequiredWithoutTextAnswersNestedInputObjectSchema).optional()
}).strict();
