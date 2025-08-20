import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileTypeSchema } from '../enums/FileType.schema'

export const FileUncheckedCreateWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.FileUncheckedCreateWithoutEquipmentInput, Prisma.FileUncheckedCreateWithoutEquipmentInput> = z.object({
  id: z.string().optional(),
  filename: z.string(),
  originalName: z.string(),
  url: z.string(),
  type: FileTypeSchema,
  size: z.number().int().nullish(),
  createdAt: z.date().optional(),
  maintenanceId: z.string().nullish()
}).strict();
export const FileUncheckedCreateWithoutEquipmentInputObjectZodSchema = z.object({
  id: z.string().optional(),
  filename: z.string(),
  originalName: z.string(),
  url: z.string(),
  type: FileTypeSchema,
  size: z.number().int().nullish(),
  createdAt: z.date().optional(),
  maintenanceId: z.string().nullish()
}).strict();
