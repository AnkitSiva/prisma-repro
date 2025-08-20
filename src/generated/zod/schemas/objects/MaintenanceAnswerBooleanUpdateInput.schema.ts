import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { BoolFieldUpdateOperationsInputObjectSchema } from './BoolFieldUpdateOperationsInput.schema';
import { MaintenanceProtocolUpdateOneRequiredWithoutBooleanAnswersNestedInputObjectSchema } from './MaintenanceProtocolUpdateOneRequiredWithoutBooleanAnswersNestedInput.schema';
import { MaintenanceQuestionUpdateOneRequiredWithoutBooleanAnswersNestedInputObjectSchema } from './MaintenanceQuestionUpdateOneRequiredWithoutBooleanAnswersNestedInput.schema'

export const MaintenanceAnswerBooleanUpdateInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUpdateInput, Prisma.MaintenanceAnswerBooleanUpdateInput> = z.object({
  value: z.union([z.boolean(), z.lazy(() => BoolFieldUpdateOperationsInputObjectSchema)]).optional(),
  protocol: z.lazy(() => MaintenanceProtocolUpdateOneRequiredWithoutBooleanAnswersNestedInputObjectSchema).optional(),
  question: z.lazy(() => MaintenanceQuestionUpdateOneRequiredWithoutBooleanAnswersNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceAnswerBooleanUpdateInputObjectZodSchema = z.object({
  value: z.union([z.boolean(), z.lazy(() => BoolFieldUpdateOperationsInputObjectSchema)]).optional(),
  protocol: z.lazy(() => MaintenanceProtocolUpdateOneRequiredWithoutBooleanAnswersNestedInputObjectSchema).optional(),
  question: z.lazy(() => MaintenanceQuestionUpdateOneRequiredWithoutBooleanAnswersNestedInputObjectSchema).optional()
}).strict();
