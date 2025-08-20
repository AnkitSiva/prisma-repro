import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntervalTypeSchema } from '../enums/IntervalType.schema'

export const EnumIntervalTypeFieldUpdateOperationsInputObjectSchema: z.ZodType<Prisma.EnumIntervalTypeFieldUpdateOperationsInput, Prisma.EnumIntervalTypeFieldUpdateOperationsInput> = z.object({
  set: IntervalTypeSchema.optional()
}).strict();
export const EnumIntervalTypeFieldUpdateOperationsInputObjectZodSchema = z.object({
  set: IntervalTypeSchema.optional()
}).strict();
