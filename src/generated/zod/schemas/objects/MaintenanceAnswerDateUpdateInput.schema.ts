import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { MaintenanceProtocolUpdateOneRequiredWithoutDateAnswersNestedInputObjectSchema } from './MaintenanceProtocolUpdateOneRequiredWithoutDateAnswersNestedInput.schema';
import { MaintenanceQuestionUpdateOneRequiredWithoutDateAnswersNestedInputObjectSchema } from './MaintenanceQuestionUpdateOneRequiredWithoutDateAnswersNestedInput.schema'

export const MaintenanceAnswerDateUpdateInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUpdateInput, Prisma.MaintenanceAnswerDateUpdateInput> = z.object({
  value: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  protocol: z.lazy(() => MaintenanceProtocolUpdateOneRequiredWithoutDateAnswersNestedInputObjectSchema).optional(),
  question: z.lazy(() => MaintenanceQuestionUpdateOneRequiredWithoutDateAnswersNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceAnswerDateUpdateInputObjectZodSchema = z.object({
  value: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  protocol: z.lazy(() => MaintenanceProtocolUpdateOneRequiredWithoutDateAnswersNestedInputObjectSchema).optional(),
  question: z.lazy(() => MaintenanceQuestionUpdateOneRequiredWithoutDateAnswersNestedInputObjectSchema).optional()
}).strict();
