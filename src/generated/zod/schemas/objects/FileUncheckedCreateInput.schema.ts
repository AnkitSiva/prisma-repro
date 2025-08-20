import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileTypeSchema } from '../enums/FileType.schema'

export const FileUncheckedCreateInputObjectSchema: z.ZodType<Prisma.FileUncheckedCreateInput, Prisma.FileUncheckedCreateInput> = z.object({
  id: z.string().optional(),
  filename: z.string(),
  originalName: z.string(),
  url: z.string(),
  type: FileTypeSchema,
  size: z.number().int().nullish(),
  createdAt: z.date().optional(),
  equipmentId: z.string().nullish(),
  maintenanceId: z.string().nullish()
}).strict();
export const FileUncheckedCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  filename: z.string(),
  originalName: z.string(),
  url: z.string(),
  type: FileTypeSchema,
  size: z.number().int().nullish(),
  createdAt: z.date().optional(),
  equipmentId: z.string().nullish(),
  maintenanceId: z.string().nullish()
}).strict();
