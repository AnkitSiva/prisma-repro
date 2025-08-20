import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema } from './FileUncheckedCreateNestedManyWithoutEquipmentInput.schema';
import { MaintenanceUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema } from './MaintenanceUncheckedCreateNestedManyWithoutEquipmentInput.schema';
import { MaintenanceTypeUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema } from './MaintenanceTypeUncheckedCreateNestedManyWithoutEquipmentInput.schema'

export const EquipmentUncheckedCreateInputObjectSchema: z.ZodType<Prisma.EquipmentUncheckedCreateInput, Prisma.EquipmentUncheckedCreateInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customerId: z.string(),
  files: z.lazy(() => FileUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional()
}).strict();
export const EquipmentUncheckedCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customerId: z.string(),
  files: z.lazy(() => FileUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional()
}).strict();
