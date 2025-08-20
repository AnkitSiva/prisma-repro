import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema } from './FileUncheckedCreateNestedManyWithoutEquipmentInput.schema';
import { MaintenanceUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema } from './MaintenanceUncheckedCreateNestedManyWithoutEquipmentInput.schema'

export const EquipmentUncheckedCreateWithoutMaintenanceTypesInputObjectSchema: z.ZodType<Prisma.EquipmentUncheckedCreateWithoutMaintenanceTypesInput, Prisma.EquipmentUncheckedCreateWithoutMaintenanceTypesInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customerId: z.string(),
  files: z.lazy(() => FileUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional()
}).strict();
export const EquipmentUncheckedCreateWithoutMaintenanceTypesInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customerId: z.string(),
  files: z.lazy(() => FileUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional()
}).strict();
