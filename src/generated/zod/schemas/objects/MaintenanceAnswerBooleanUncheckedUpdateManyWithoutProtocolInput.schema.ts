import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { BoolFieldUpdateOperationsInputObjectSchema } from './BoolFieldUpdateOperationsInput.schema';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema'

export const MaintenanceAnswerBooleanUncheckedUpdateManyWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUncheckedUpdateManyWithoutProtocolInput, Prisma.MaintenanceAnswerBooleanUncheckedUpdateManyWithoutProtocolInput> = z.object({
  value: z.union([z.boolean(), z.lazy(() => BoolFieldUpdateOperationsInputObjectSchema)]).optional(),
  questionId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional()
}).strict();
export const MaintenanceAnswerBooleanUncheckedUpdateManyWithoutProtocolInputObjectZodSchema = z.object({
  value: z.union([z.boolean(), z.lazy(() => BoolFieldUpdateOperationsInputObjectSchema)]).optional(),
  questionId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional()
}).strict();
