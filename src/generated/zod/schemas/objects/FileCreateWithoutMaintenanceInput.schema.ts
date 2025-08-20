import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileTypeSchema } from '../enums/FileType.schema';
import { EquipmentCreateNestedOneWithoutFilesInputObjectSchema } from './EquipmentCreateNestedOneWithoutFilesInput.schema'

export const FileCreateWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.FileCreateWithoutMaintenanceInput, Prisma.FileCreateWithoutMaintenanceInput> = z.object({
  id: z.string().optional(),
  filename: z.string(),
  originalName: z.string(),
  url: z.string(),
  type: FileTypeSchema,
  size: z.number().int().nullish(),
  createdAt: z.date().optional(),
  equipment: z.lazy(() => EquipmentCreateNestedOneWithoutFilesInputObjectSchema).optional()
}).strict();
export const FileCreateWithoutMaintenanceInputObjectZodSchema = z.object({
  id: z.string().optional(),
  filename: z.string(),
  originalName: z.string(),
  url: z.string(),
  type: FileTypeSchema,
  size: z.number().int().nullish(),
  createdAt: z.date().optional(),
  equipment: z.lazy(() => EquipmentCreateNestedOneWithoutFilesInputObjectSchema).optional()
}).strict();
