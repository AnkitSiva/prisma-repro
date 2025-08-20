import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { MaintenanceProtocolUpdateOneRequiredWithoutDateAnswersNestedInputObjectSchema } from './MaintenanceProtocolUpdateOneRequiredWithoutDateAnswersNestedInput.schema'

export const MaintenanceAnswerDateUpdateWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUpdateWithoutQuestionInput, Prisma.MaintenanceAnswerDateUpdateWithoutQuestionInput> = z.object({
  value: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  protocol: z.lazy(() => MaintenanceProtocolUpdateOneRequiredWithoutDateAnswersNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceAnswerDateUpdateWithoutQuestionInputObjectZodSchema = z.object({
  value: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  protocol: z.lazy(() => MaintenanceProtocolUpdateOneRequiredWithoutDateAnswersNestedInputObjectSchema).optional()
}).strict();
