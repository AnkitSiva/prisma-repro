import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileTypeSchema } from '../enums/FileType.schema'

export const EnumFileTypeFieldUpdateOperationsInputObjectSchema: z.ZodType<Prisma.EnumFileTypeFieldUpdateOperationsInput, Prisma.EnumFileTypeFieldUpdateOperationsInput> = z.object({
  set: FileTypeSchema.optional()
}).strict();
export const EnumFileTypeFieldUpdateOperationsInputObjectZodSchema = z.object({
  set: FileTypeSchema.optional()
}).strict();
