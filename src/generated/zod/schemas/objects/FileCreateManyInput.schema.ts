import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileTypeSchema } from '../enums/FileType.schema'

export const FileCreateManyInputObjectSchema: z.ZodType<Prisma.FileCreateManyInput, Prisma.FileCreateManyInput> = z.object({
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
export const FileCreateManyInputObjectZodSchema = z.object({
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
