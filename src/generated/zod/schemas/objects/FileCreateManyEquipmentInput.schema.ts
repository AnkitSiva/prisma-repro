import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileTypeSchema } from '../enums/FileType.schema'

export const FileCreateManyEquipmentInputObjectSchema: z.ZodType<Prisma.FileCreateManyEquipmentInput, Prisma.FileCreateManyEquipmentInput> = z.object({
  id: z.string().optional(),
  filename: z.string(),
  originalName: z.string(),
  url: z.string(),
  type: FileTypeSchema,
  size: z.number().int().nullish(),
  createdAt: z.date().optional(),
  maintenanceId: z.string().nullish()
}).strict();
export const FileCreateManyEquipmentInputObjectZodSchema = z.object({
  id: z.string().optional(),
  filename: z.string(),
  originalName: z.string(),
  url: z.string(),
  type: FileTypeSchema,
  size: z.number().int().nullish(),
  createdAt: z.date().optional(),
  maintenanceId: z.string().nullish()
}).strict();
