import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerCreateNestedOneWithoutEquipmentInputObjectSchema } from './CustomerCreateNestedOneWithoutEquipmentInput.schema';
import { FileCreateNestedManyWithoutEquipmentInputObjectSchema } from './FileCreateNestedManyWithoutEquipmentInput.schema';
import { MaintenanceTypeCreateNestedManyWithoutEquipmentInputObjectSchema } from './MaintenanceTypeCreateNestedManyWithoutEquipmentInput.schema'

export const EquipmentCreateWithoutMaintenancesInputObjectSchema: z.ZodType<Prisma.EquipmentCreateWithoutMaintenancesInput, Prisma.EquipmentCreateWithoutMaintenancesInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customer: z.lazy(() => CustomerCreateNestedOneWithoutEquipmentInputObjectSchema),
  files: z.lazy(() => FileCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeCreateNestedManyWithoutEquipmentInputObjectSchema).optional()
}).strict();
export const EquipmentCreateWithoutMaintenancesInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customer: z.lazy(() => CustomerCreateNestedOneWithoutEquipmentInputObjectSchema),
  files: z.lazy(() => FileCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeCreateNestedManyWithoutEquipmentInputObjectSchema).optional()
}).strict();
