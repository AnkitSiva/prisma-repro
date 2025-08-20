import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema'

export const MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionInput, Prisma.MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionInput> = z.object({
  value: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  protocolId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional()
}).strict();
export const MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionInputObjectZodSchema = z.object({
  value: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  protocolId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional()
}).strict();
