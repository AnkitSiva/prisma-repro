import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema'

export const MaintenanceAnswerTextUpdateManyMutationInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUpdateManyMutationInput, Prisma.MaintenanceAnswerTextUpdateManyMutationInput> = z.object({
  value: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional()
}).strict();
export const MaintenanceAnswerTextUpdateManyMutationInputObjectZodSchema = z.object({
  value: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional()
}).strict();
