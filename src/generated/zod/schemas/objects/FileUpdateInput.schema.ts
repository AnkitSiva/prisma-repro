import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { FileTypeSchema } from '../enums/FileType.schema';
import { EnumFileTypeFieldUpdateOperationsInputObjectSchema } from './EnumFileTypeFieldUpdateOperationsInput.schema';
import { NullableIntFieldUpdateOperationsInputObjectSchema } from './NullableIntFieldUpdateOperationsInput.schema';
import { EquipmentUpdateOneWithoutFilesNestedInputObjectSchema } from './EquipmentUpdateOneWithoutFilesNestedInput.schema';
import { MaintenanceUpdateOneWithoutFilesNestedInputObjectSchema } from './MaintenanceUpdateOneWithoutFilesNestedInput.schema'

export const FileUpdateInputObjectSchema: z.ZodType<Prisma.FileUpdateInput, Prisma.FileUpdateInput> = z.object({
  filename: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  originalName: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  url: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  type: z.union([FileTypeSchema, z.lazy(() => EnumFileTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  size: z.union([z.number().int(), z.lazy(() => NullableIntFieldUpdateOperationsInputObjectSchema)]).nullish(),
  equipment: z.lazy(() => EquipmentUpdateOneWithoutFilesNestedInputObjectSchema).optional(),
  maintenance: z.lazy(() => MaintenanceUpdateOneWithoutFilesNestedInputObjectSchema).optional()
}).strict();
export const FileUpdateInputObjectZodSchema = z.object({
  filename: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  originalName: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  url: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  type: z.union([FileTypeSchema, z.lazy(() => EnumFileTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  size: z.union([z.number().int(), z.lazy(() => NullableIntFieldUpdateOperationsInputObjectSchema)]).nullish(),
  equipment: z.lazy(() => EquipmentUpdateOneWithoutFilesNestedInputObjectSchema).optional(),
  maintenance: z.lazy(() => MaintenanceUpdateOneWithoutFilesNestedInputObjectSchema).optional()
}).strict();
