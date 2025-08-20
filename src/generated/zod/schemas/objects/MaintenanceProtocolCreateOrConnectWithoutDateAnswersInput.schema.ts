import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolCreateWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolCreateWithoutDateAnswersInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutDateAnswersInput.schema'

export const MaintenanceProtocolCreateOrConnectWithoutDateAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCreateOrConnectWithoutDateAnswersInput, Prisma.MaintenanceProtocolCreateOrConnectWithoutDateAnswersInput> = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutDateAnswersInputObjectSchema)])
}).strict();
export const MaintenanceProtocolCreateOrConnectWithoutDateAnswersInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutDateAnswersInputObjectSchema)])
}).strict();
