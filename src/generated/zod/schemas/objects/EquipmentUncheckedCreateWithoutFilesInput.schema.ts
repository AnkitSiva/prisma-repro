import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema } from './MaintenanceUncheckedCreateNestedManyWithoutEquipmentInput.schema';
import { MaintenanceTypeUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema } from './MaintenanceTypeUncheckedCreateNestedManyWithoutEquipmentInput.schema'

export const EquipmentUncheckedCreateWithoutFilesInputObjectSchema: z.ZodType<Prisma.EquipmentUncheckedCreateWithoutFilesInput, Prisma.EquipmentUncheckedCreateWithoutFilesInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customerId: z.string(),
  maintenances: z.lazy(() => MaintenanceUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional()
}).strict();
export const EquipmentUncheckedCreateWithoutFilesInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customerId: z.string(),
  maintenances: z.lazy(() => MaintenanceUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema).optional()
}).strict();
