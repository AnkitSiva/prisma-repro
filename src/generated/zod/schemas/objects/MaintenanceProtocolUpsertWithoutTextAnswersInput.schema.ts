import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolUpdateWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolUpdateWithoutTextAnswersInput.schema';
import { MaintenanceProtocolUncheckedUpdateWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedUpdateWithoutTextAnswersInput.schema';
import { MaintenanceProtocolCreateWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolCreateWithoutTextAnswersInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutTextAnswersInput.schema';
import { MaintenanceProtocolWhereInputObjectSchema } from './MaintenanceProtocolWhereInput.schema'

export const MaintenanceProtocolUpsertWithoutTextAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpsertWithoutTextAnswersInput, Prisma.MaintenanceProtocolUpsertWithoutTextAnswersInput> = z.object({
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutTextAnswersInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutTextAnswersInputObjectSchema)]),
  where: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolUpsertWithoutTextAnswersInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutTextAnswersInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutTextAnswersInputObjectSchema)]),
  where: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional()
}).strict();
