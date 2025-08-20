import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileCreateNestedManyWithoutEquipmentInputObjectSchema } from './FileCreateNestedManyWithoutEquipmentInput.schema';
import { MaintenanceCreateNestedManyWithoutEquipmentInputObjectSchema } from './MaintenanceCreateNestedManyWithoutEquipmentInput.schema';
import { MaintenanceTypeCreateNestedManyWithoutEquipmentInputObjectSchema } from './MaintenanceTypeCreateNestedManyWithoutEquipmentInput.schema'

export const EquipmentCreateWithoutCustomerInputObjectSchema: z.ZodType<Prisma.EquipmentCreateWithoutCustomerInput, Prisma.EquipmentCreateWithoutCustomerInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  files: z.lazy(() => FileCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeCreateNestedManyWithoutEquipmentInputObjectSchema).optional()
}).strict();
export const EquipmentCreateWithoutCustomerInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  files: z.lazy(() => FileCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeCreateNestedManyWithoutEquipmentInputObjectSchema).optional()
}).strict();
