import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema } from './FileUncheckedCreateNestedManyWithoutEquipmentInput.schema';
import { MaintenanceTypeUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema } from './MaintenanceTypeUncheckedCreateNestedManyWithoutEquipmentInput.schema'

export const EquipmentUncheckedCreateWithoutMaintenancesInputObjectSchema: z.ZodType<Prisma.EquipmentUncheckedCreateWithoutMaintenancesInput, Prisma.EquipmentUncheckedCreateWithoutMaintenancesInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customerId: z.string(),
  files: z.lazy(() => FileUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional()
}).strict();
export const EquipmentUncheckedCreateWithoutMaintenancesInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customerId: z.string(),
  files: z.lazy(() => FileUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional()
}).strict();
