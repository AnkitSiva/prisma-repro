import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { BoolFieldUpdateOperationsInputObjectSchema } from './BoolFieldUpdateOperationsInput.schema'

export const MaintenanceAnswerBooleanUpdateManyMutationInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUpdateManyMutationInput, Prisma.MaintenanceAnswerBooleanUpdateManyMutationInput> = z.object({
  value: z.union([z.boolean(), z.lazy(() => BoolFieldUpdateOperationsInputObjectSchema)]).optional()
}).strict();
export const MaintenanceAnswerBooleanUpdateManyMutationInputObjectZodSchema = z.object({
  value: z.union([z.boolean(), z.lazy(() => BoolFieldUpdateOperationsInputObjectSchema)]).optional()
}).strict();
