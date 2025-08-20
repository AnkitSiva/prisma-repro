import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { BoolFieldUpdateOperationsInputObjectSchema } from './BoolFieldUpdateOperationsInput.schema';
import { MaintenanceQuestionUpdateOneRequiredWithoutBooleanAnswersNestedInputObjectSchema } from './MaintenanceQuestionUpdateOneRequiredWithoutBooleanAnswersNestedInput.schema'

export const MaintenanceAnswerBooleanUpdateWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUpdateWithoutProtocolInput, Prisma.MaintenanceAnswerBooleanUpdateWithoutProtocolInput> = z.object({
  value: z.union([z.boolean(), z.lazy(() => BoolFieldUpdateOperationsInputObjectSchema)]).optional(),
  question: z.lazy(() => MaintenanceQuestionUpdateOneRequiredWithoutBooleanAnswersNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceAnswerBooleanUpdateWithoutProtocolInputObjectZodSchema = z.object({
  value: z.union([z.boolean(), z.lazy(() => BoolFieldUpdateOperationsInputObjectSchema)]).optional(),
  question: z.lazy(() => MaintenanceQuestionUpdateOneRequiredWithoutBooleanAnswersNestedInputObjectSchema).optional()
}).strict();
