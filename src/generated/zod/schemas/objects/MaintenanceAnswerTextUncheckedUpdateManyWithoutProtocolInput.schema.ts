import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema'

export const MaintenanceAnswerTextUncheckedUpdateManyWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUncheckedUpdateManyWithoutProtocolInput, Prisma.MaintenanceAnswerTextUncheckedUpdateManyWithoutProtocolInput> = z.object({
  value: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  questionId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional()
}).strict();
export const MaintenanceAnswerTextUncheckedUpdateManyWithoutProtocolInputObjectZodSchema = z.object({
  value: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  questionId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional()
}).strict();
