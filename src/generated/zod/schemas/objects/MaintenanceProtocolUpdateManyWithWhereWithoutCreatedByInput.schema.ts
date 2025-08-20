import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolScalarWhereInputObjectSchema } from './MaintenanceProtocolScalarWhereInput.schema';
import { MaintenanceProtocolUpdateManyMutationInputObjectSchema } from './MaintenanceProtocolUpdateManyMutationInput.schema';
import { MaintenanceProtocolUncheckedUpdateManyWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolUncheckedUpdateManyWithoutCreatedByInput.schema'

export const MaintenanceProtocolUpdateManyWithWhereWithoutCreatedByInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpdateManyWithWhereWithoutCreatedByInput, Prisma.MaintenanceProtocolUpdateManyWithWhereWithoutCreatedByInput> = z.object({
  where: z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceProtocolUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateManyWithoutCreatedByInputObjectSchema)])
}).strict();
export const MaintenanceProtocolUpdateManyWithWhereWithoutCreatedByInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceProtocolUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateManyWithoutCreatedByInputObjectSchema)])
}).strict();
