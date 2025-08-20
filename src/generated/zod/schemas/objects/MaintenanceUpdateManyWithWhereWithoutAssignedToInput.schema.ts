import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceScalarWhereInputObjectSchema } from './MaintenanceScalarWhereInput.schema';
import { MaintenanceUpdateManyMutationInputObjectSchema } from './MaintenanceUpdateManyMutationInput.schema';
import { MaintenanceUncheckedUpdateManyWithoutAssignedToInputObjectSchema } from './MaintenanceUncheckedUpdateManyWithoutAssignedToInput.schema'

export const MaintenanceUpdateManyWithWhereWithoutAssignedToInputObjectSchema: z.ZodType<Prisma.MaintenanceUpdateManyWithWhereWithoutAssignedToInput, Prisma.MaintenanceUpdateManyWithWhereWithoutAssignedToInput> = z.object({
  where: z.lazy(() => MaintenanceScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateManyWithoutAssignedToInputObjectSchema)])
}).strict();
export const MaintenanceUpdateManyWithWhereWithoutAssignedToInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateManyWithoutAssignedToInputObjectSchema)])
}).strict();
