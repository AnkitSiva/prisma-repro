import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerCreateNestedOneWithoutEquipmentInputObjectSchema } from './CustomerCreateNestedOneWithoutEquipmentInput.schema';
import { MaintenanceCreateNestedManyWithoutEquipmentInputObjectSchema } from './MaintenanceCreateNestedManyWithoutEquipmentInput.schema';
import { MaintenanceTypeCreateNestedManyWithoutEquipmentInputObjectSchema } from './MaintenanceTypeCreateNestedManyWithoutEquipmentInput.schema'

export const EquipmentCreateWithoutFilesInputObjectSchema: z.ZodType<Prisma.EquipmentCreateWithoutFilesInput, Prisma.EquipmentCreateWithoutFilesInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customer: z.lazy(() => CustomerCreateNestedOneWithoutEquipmentInputObjectSchema),
  maintenances: z.lazy(() => MaintenanceCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeCreateNestedManyWithoutEquipmentInputObjectSchema).optional()
}).strict();
export const EquipmentCreateWithoutFilesInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customer: z.lazy(() => CustomerCreateNestedOneWithoutEquipmentInputObjectSchema),
  maintenances: z.lazy(() => MaintenanceCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeCreateNestedManyWithoutEquipmentInputObjectSchema).optional()
}).strict();
