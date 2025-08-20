import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerArgsObjectSchema } from './CustomerArgs.schema';
import { FileFindManySchema } from '../findManyFile.schema';
import { MaintenanceFindManySchema } from '../findManyMaintenance.schema';
import { MaintenanceTypeFindManySchema } from '../findManyMaintenanceType.schema';
import { EquipmentCountOutputTypeArgsObjectSchema } from './EquipmentCountOutputTypeArgs.schema'

export const EquipmentSelectObjectSchema: z.ZodType<Prisma.EquipmentSelect, Prisma.EquipmentSelect> = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  description: z.boolean().optional(),
  mainPhotoUrl: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  customer: z.union([z.boolean(), z.lazy(() => CustomerArgsObjectSchema)]).optional(),
  customerId: z.boolean().optional(),
  files: z.union([z.boolean(), z.lazy(() => FileFindManySchema)]).optional(),
  maintenances: z.union([z.boolean(), z.lazy(() => MaintenanceFindManySchema)]).optional(),
  maintenanceTypes: z.union([z.boolean(), z.lazy(() => MaintenanceTypeFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => EquipmentCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const EquipmentSelectObjectZodSchema = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  description: z.boolean().optional(),
  mainPhotoUrl: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  customer: z.union([z.boolean(), z.lazy(() => CustomerArgsObjectSchema)]).optional(),
  customerId: z.boolean().optional(),
  files: z.union([z.boolean(), z.lazy(() => FileFindManySchema)]).optional(),
  maintenances: z.union([z.boolean(), z.lazy(() => MaintenanceFindManySchema)]).optional(),
  maintenanceTypes: z.union([z.boolean(), z.lazy(() => MaintenanceTypeFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => EquipmentCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
