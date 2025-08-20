import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolCreateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolCreateWithoutBooleanAnswersInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutBooleanAnswersInput.schema'

export const MaintenanceProtocolCreateOrConnectWithoutBooleanAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCreateOrConnectWithoutBooleanAnswersInput, Prisma.MaintenanceProtocolCreateOrConnectWithoutBooleanAnswersInput> = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutBooleanAnswersInputObjectSchema)])
}).strict();
export const MaintenanceProtocolCreateOrConnectWithoutBooleanAnswersInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutBooleanAnswersInputObjectSchema)])
}).strict();
