import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceScalarWhereInputObjectSchema } from './MaintenanceScalarWhereInput.schema';
import { MaintenanceUpdateManyMutationInputObjectSchema } from './MaintenanceUpdateManyMutationInput.schema';
import { MaintenanceUncheckedUpdateManyWithoutEquipmentInputObjectSchema } from './MaintenanceUncheckedUpdateManyWithoutEquipmentInput.schema'

export const MaintenanceUpdateManyWithWhereWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceUpdateManyWithWhereWithoutEquipmentInput, Prisma.MaintenanceUpdateManyWithWhereWithoutEquipmentInput> = z.object({
  where: z.lazy(() => MaintenanceScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateManyWithoutEquipmentInputObjectSchema)])
}).strict();
export const MaintenanceUpdateManyWithWhereWithoutEquipmentInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateManyWithoutEquipmentInputObjectSchema)])
}).strict();
