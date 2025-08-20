import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceScalarWhereInputObjectSchema } from './MaintenanceScalarWhereInput.schema';
import { MaintenanceUpdateManyMutationInputObjectSchema } from './MaintenanceUpdateManyMutationInput.schema';
import { MaintenanceUncheckedUpdateManyWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceUncheckedUpdateManyWithoutMaintenanceTypeInput.schema'

export const MaintenanceUpdateManyWithWhereWithoutMaintenanceTypeInputObjectSchema: z.ZodType<Prisma.MaintenanceUpdateManyWithWhereWithoutMaintenanceTypeInput, Prisma.MaintenanceUpdateManyWithWhereWithoutMaintenanceTypeInput> = z.object({
  where: z.lazy(() => MaintenanceScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateManyWithoutMaintenanceTypeInputObjectSchema)])
}).strict();
export const MaintenanceUpdateManyWithWhereWithoutMaintenanceTypeInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateManyWithoutMaintenanceTypeInputObjectSchema)])
}).strict();
