import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeScalarWhereInputObjectSchema } from './MaintenanceTypeScalarWhereInput.schema';
import { MaintenanceTypeUpdateManyMutationInputObjectSchema } from './MaintenanceTypeUpdateManyMutationInput.schema';
import { MaintenanceTypeUncheckedUpdateManyWithoutEquipmentInputObjectSchema } from './MaintenanceTypeUncheckedUpdateManyWithoutEquipmentInput.schema'

export const MaintenanceTypeUpdateManyWithWhereWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUpdateManyWithWhereWithoutEquipmentInput, Prisma.MaintenanceTypeUpdateManyWithWhereWithoutEquipmentInput> = z.object({
  where: z.lazy(() => MaintenanceTypeScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceTypeUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateManyWithoutEquipmentInputObjectSchema)])
}).strict();
export const MaintenanceTypeUpdateManyWithWhereWithoutEquipmentInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceTypeScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceTypeUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateManyWithoutEquipmentInputObjectSchema)])
}).strict();
