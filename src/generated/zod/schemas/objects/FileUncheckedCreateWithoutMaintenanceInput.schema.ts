import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileTypeSchema } from '../enums/FileType.schema'

export const FileUncheckedCreateWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.FileUncheckedCreateWithoutMaintenanceInput, Prisma.FileUncheckedCreateWithoutMaintenanceInput> = z.object({
  id: z.string().optional(),
  filename: z.string(),
  originalName: z.string(),
  url: z.string(),
  type: FileTypeSchema,
  size: z.number().int().nullish(),
  createdAt: z.date().optional(),
  equipmentId: z.string().nullish()
}).strict();
export const FileUncheckedCreateWithoutMaintenanceInputObjectZodSchema = z.object({
  id: z.string().optional(),
  filename: z.string(),
  originalName: z.string(),
  url: z.string(),
  type: FileTypeSchema,
  size: z.number().int().nullish(),
  createdAt: z.date().optional(),
  equipmentId: z.string().nullish()
}).strict();
