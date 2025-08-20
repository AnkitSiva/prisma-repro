import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileTypeSchema } from '../enums/FileType.schema';
import { MaintenanceCreateNestedOneWithoutFilesInputObjectSchema } from './MaintenanceCreateNestedOneWithoutFilesInput.schema'

export const FileCreateWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.FileCreateWithoutEquipmentInput, Prisma.FileCreateWithoutEquipmentInput> = z.object({
  id: z.string().optional(),
  filename: z.string(),
  originalName: z.string(),
  url: z.string(),
  type: FileTypeSchema,
  size: z.number().int().nullish(),
  createdAt: z.date().optional(),
  maintenance: z.lazy(() => MaintenanceCreateNestedOneWithoutFilesInputObjectSchema).optional()
}).strict();
export const FileCreateWithoutEquipmentInputObjectZodSchema = z.object({
  id: z.string().optional(),
  filename: z.string(),
  originalName: z.string(),
  url: z.string(),
  type: FileTypeSchema,
  size: z.number().int().nullish(),
  createdAt: z.date().optional(),
  maintenance: z.lazy(() => MaintenanceCreateNestedOneWithoutFilesInputObjectSchema).optional()
}).strict();
