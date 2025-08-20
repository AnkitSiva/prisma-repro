import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolWhereInputObjectSchema } from './MaintenanceProtocolWhereInput.schema';
import { MaintenanceProtocolUpdateWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolUpdateWithoutTextAnswersInput.schema';
import { MaintenanceProtocolUncheckedUpdateWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedUpdateWithoutTextAnswersInput.schema'

export const MaintenanceProtocolUpdateToOneWithWhereWithoutTextAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpdateToOneWithWhereWithoutTextAnswersInput, Prisma.MaintenanceProtocolUpdateToOneWithWhereWithoutTextAnswersInput> = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutTextAnswersInputObjectSchema)])
}).strict();
export const MaintenanceProtocolUpdateToOneWithWhereWithoutTextAnswersInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutTextAnswersInputObjectSchema)])
}).strict();
