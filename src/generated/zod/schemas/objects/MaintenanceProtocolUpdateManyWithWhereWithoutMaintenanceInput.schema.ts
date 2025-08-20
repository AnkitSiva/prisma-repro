import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolScalarWhereInputObjectSchema } from './MaintenanceProtocolScalarWhereInput.schema';
import { MaintenanceProtocolUpdateManyMutationInputObjectSchema } from './MaintenanceProtocolUpdateManyMutationInput.schema';
import { MaintenanceProtocolUncheckedUpdateManyWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolUncheckedUpdateManyWithoutMaintenanceInput.schema'

export const MaintenanceProtocolUpdateManyWithWhereWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpdateManyWithWhereWithoutMaintenanceInput, Prisma.MaintenanceProtocolUpdateManyWithWhereWithoutMaintenanceInput> = z.object({
  where: z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceProtocolUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateManyWithoutMaintenanceInputObjectSchema)])
}).strict();
export const MaintenanceProtocolUpdateManyWithWhereWithoutMaintenanceInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceProtocolUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateManyWithoutMaintenanceInputObjectSchema)])
}).strict();
