import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolUpdateWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolUpdateWithoutDateAnswersInput.schema';
import { MaintenanceProtocolUncheckedUpdateWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedUpdateWithoutDateAnswersInput.schema';
import { MaintenanceProtocolCreateWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolCreateWithoutDateAnswersInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutDateAnswersInput.schema';
import { MaintenanceProtocolWhereInputObjectSchema } from './MaintenanceProtocolWhereInput.schema'

export const MaintenanceProtocolUpsertWithoutDateAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpsertWithoutDateAnswersInput, Prisma.MaintenanceProtocolUpsertWithoutDateAnswersInput> = z.object({
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutDateAnswersInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutDateAnswersInputObjectSchema)]),
  where: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolUpsertWithoutDateAnswersInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutDateAnswersInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutDateAnswersInputObjectSchema)]),
  where: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional()
}).strict();
