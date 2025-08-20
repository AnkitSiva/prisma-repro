import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerCreateNestedOneWithoutEquipmentInputObjectSchema } from './CustomerCreateNestedOneWithoutEquipmentInput.schema';
import { FileCreateNestedManyWithoutEquipmentInputObjectSchema } from './FileCreateNestedManyWithoutEquipmentInput.schema';
import { MaintenanceCreateNestedManyWithoutEquipmentInputObjectSchema } from './MaintenanceCreateNestedManyWithoutEquipmentInput.schema'

export const EquipmentCreateWithoutMaintenanceTypesInputObjectSchema: z.ZodType<Prisma.EquipmentCreateWithoutMaintenanceTypesInput, Prisma.EquipmentCreateWithoutMaintenanceTypesInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customer: z.lazy(() => CustomerCreateNestedOneWithoutEquipmentInputObjectSchema),
  files: z.lazy(() => FileCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceCreateNestedManyWithoutEquipmentInputObjectSchema).optional()
}).strict();
export const EquipmentCreateWithoutMaintenanceTypesInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customer: z.lazy(() => CustomerCreateNestedOneWithoutEquipmentInputObjectSchema),
  files: z.lazy(() => FileCreateNestedManyWithoutEquipmentInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceCreateNestedManyWithoutEquipmentInputObjectSchema).optional()
}).strict();
