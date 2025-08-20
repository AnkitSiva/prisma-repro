import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { MaintenanceProtocolUpdateOneRequiredWithoutTextAnswersNestedInputObjectSchema } from './MaintenanceProtocolUpdateOneRequiredWithoutTextAnswersNestedInput.schema'

export const MaintenanceAnswerTextUpdateWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUpdateWithoutQuestionInput, Prisma.MaintenanceAnswerTextUpdateWithoutQuestionInput> = z.object({
  value: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  protocol: z.lazy(() => MaintenanceProtocolUpdateOneRequiredWithoutTextAnswersNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceAnswerTextUpdateWithoutQuestionInputObjectZodSchema = z.object({
  value: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  protocol: z.lazy(() => MaintenanceProtocolUpdateOneRequiredWithoutTextAnswersNestedInputObjectSchema).optional()
}).strict();
