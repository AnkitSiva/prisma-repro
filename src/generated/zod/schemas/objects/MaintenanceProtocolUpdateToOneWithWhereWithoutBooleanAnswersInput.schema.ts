import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolWhereInputObjectSchema } from './MaintenanceProtocolWhereInput.schema';
import { MaintenanceProtocolUpdateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolUpdateWithoutBooleanAnswersInput.schema';
import { MaintenanceProtocolUncheckedUpdateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedUpdateWithoutBooleanAnswersInput.schema'

export const MaintenanceProtocolUpdateToOneWithWhereWithoutBooleanAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpdateToOneWithWhereWithoutBooleanAnswersInput, Prisma.MaintenanceProtocolUpdateToOneWithWhereWithoutBooleanAnswersInput> = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutBooleanAnswersInputObjectSchema)])
}).strict();
export const MaintenanceProtocolUpdateToOneWithWhereWithoutBooleanAnswersInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutBooleanAnswersInputObjectSchema)])
}).strict();
