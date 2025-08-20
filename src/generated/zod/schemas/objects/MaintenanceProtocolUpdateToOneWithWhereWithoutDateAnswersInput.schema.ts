import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolWhereInputObjectSchema } from './MaintenanceProtocolWhereInput.schema';
import { MaintenanceProtocolUpdateWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolUpdateWithoutDateAnswersInput.schema';
import { MaintenanceProtocolUncheckedUpdateWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedUpdateWithoutDateAnswersInput.schema'

export const MaintenanceProtocolUpdateToOneWithWhereWithoutDateAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpdateToOneWithWhereWithoutDateAnswersInput, Prisma.MaintenanceProtocolUpdateToOneWithWhereWithoutDateAnswersInput> = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutDateAnswersInputObjectSchema)])
}).strict();
export const MaintenanceProtocolUpdateToOneWithWhereWithoutDateAnswersInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutDateAnswersInputObjectSchema)])
}).strict();
