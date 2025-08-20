import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema'

export const MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionInput, Prisma.MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionInput> = z.object({
  value: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  protocolId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional()
}).strict();
export const MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionInputObjectZodSchema = z.object({
  value: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  protocolId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional()
}).strict();
