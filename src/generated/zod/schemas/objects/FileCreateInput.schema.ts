import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileTypeSchema } from '../enums/FileType.schema';
import { EquipmentCreateNestedOneWithoutFilesInputObjectSchema } from './EquipmentCreateNestedOneWithoutFilesInput.schema';
import { MaintenanceCreateNestedOneWithoutFilesInputObjectSchema } from './MaintenanceCreateNestedOneWithoutFilesInput.schema'

export const FileCreateInputObjectSchema: z.ZodType<Prisma.FileCreateInput, Prisma.FileCreateInput> = z.object({
  id: z.string().optional(),
  filename: z.string(),
  originalName: z.string(),
  url: z.string(),
  type: FileTypeSchema,
  size: z.number().int().nullish(),
  createdAt: z.date().optional(),
  equipment: z.lazy(() => EquipmentCreateNestedOneWithoutFilesInputObjectSchema).optional(),
  maintenance: z.lazy(() => MaintenanceCreateNestedOneWithoutFilesInputObjectSchema).optional()
}).strict();
export const FileCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  filename: z.string(),
  originalName: z.string(),
  url: z.string(),
  type: FileTypeSchema,
  size: z.number().int().nullish(),
  createdAt: z.date().optional(),
  equipment: z.lazy(() => EquipmentCreateNestedOneWithoutFilesInputObjectSchema).optional(),
  maintenance: z.lazy(() => MaintenanceCreateNestedOneWithoutFilesInputObjectSchema).optional()
}).strict();
