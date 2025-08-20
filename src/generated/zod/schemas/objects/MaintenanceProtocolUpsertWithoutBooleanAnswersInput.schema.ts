import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolUpdateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolUpdateWithoutBooleanAnswersInput.schema';
import { MaintenanceProtocolUncheckedUpdateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedUpdateWithoutBooleanAnswersInput.schema';
import { MaintenanceProtocolCreateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolCreateWithoutBooleanAnswersInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutBooleanAnswersInput.schema';
import { MaintenanceProtocolWhereInputObjectSchema } from './MaintenanceProtocolWhereInput.schema'

export const MaintenanceProtocolUpsertWithoutBooleanAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpsertWithoutBooleanAnswersInput, Prisma.MaintenanceProtocolUpsertWithoutBooleanAnswersInput> = z.object({
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutBooleanAnswersInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutBooleanAnswersInputObjectSchema)]),
  where: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceProtocolUpsertWithoutBooleanAnswersInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutBooleanAnswersInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutBooleanAnswersInputObjectSchema)]),
  where: z.lazy(() => MaintenanceProtocolWhereInputObjectSchema).optional()
}).strict();
