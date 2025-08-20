import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { BoolFieldUpdateOperationsInputObjectSchema } from './BoolFieldUpdateOperationsInput.schema';
import { MaintenanceProtocolUpdateOneRequiredWithoutBooleanAnswersNestedInputObjectSchema } from './MaintenanceProtocolUpdateOneRequiredWithoutBooleanAnswersNestedInput.schema'

export const MaintenanceAnswerBooleanUpdateWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUpdateWithoutQuestionInput, Prisma.MaintenanceAnswerBooleanUpdateWithoutQuestionInput> = z.object({
  value: z.union([z.boolean(), z.lazy(() => BoolFieldUpdateOperationsInputObjectSchema)]).optional(),
  protocol: z.lazy(() => MaintenanceProtocolUpdateOneRequiredWithoutBooleanAnswersNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceAnswerBooleanUpdateWithoutQuestionInputObjectZodSchema = z.object({
  value: z.union([z.boolean(), z.lazy(() => BoolFieldUpdateOperationsInputObjectSchema)]).optional(),
  protocol: z.lazy(() => MaintenanceProtocolUpdateOneRequiredWithoutBooleanAnswersNestedInputObjectSchema).optional()
}).strict();
