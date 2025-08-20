import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerArgsObjectSchema } from './CustomerArgs.schema';
import { FileFindManySchema } from '../findManyFile.schema';
import { MaintenanceFindManySchema } from '../findManyMaintenance.schema';
import { MaintenanceTypeFindManySchema } from '../findManyMaintenanceType.schema';
import { EquipmentCountOutputTypeArgsObjectSchema } from './EquipmentCountOutputTypeArgs.schema'

export const EquipmentIncludeObjectSchema: z.ZodType<Prisma.EquipmentInclude, Prisma.EquipmentInclude> = z.object({
  customer: z.union([z.boolean(), z.lazy(() => CustomerArgsObjectSchema)]).optional(),
  files: z.union([z.boolean(), z.lazy(() => FileFindManySchema)]).optional(),
  maintenances: z.union([z.boolean(), z.lazy(() => MaintenanceFindManySchema)]).optional(),
  maintenanceTypes: z.union([z.boolean(), z.lazy(() => MaintenanceTypeFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => EquipmentCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const EquipmentIncludeObjectZodSchema = z.object({
  customer: z.union([z.boolean(), z.lazy(() => CustomerArgsObjectSchema)]).optional(),
  files: z.union([z.boolean(), z.lazy(() => FileFindManySchema)]).optional(),
  maintenances: z.union([z.boolean(), z.lazy(() => MaintenanceFindManySchema)]).optional(),
  maintenanceTypes: z.union([z.boolean(), z.lazy(() => MaintenanceTypeFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => EquipmentCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
