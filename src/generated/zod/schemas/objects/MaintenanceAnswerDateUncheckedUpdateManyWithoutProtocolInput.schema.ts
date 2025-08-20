import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema'

export const MaintenanceAnswerDateUncheckedUpdateManyWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUncheckedUpdateManyWithoutProtocolInput, Prisma.MaintenanceAnswerDateUncheckedUpdateManyWithoutProtocolInput> = z.object({
  value: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  questionId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional()
}).strict();
export const MaintenanceAnswerDateUncheckedUpdateManyWithoutProtocolInputObjectZodSchema = z.object({
  value: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  questionId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional()
}).strict();
