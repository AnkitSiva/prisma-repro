import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolCreateWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolCreateWithoutTextAnswersInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutTextAnswersInput.schema'

export const MaintenanceProtocolCreateOrConnectWithoutTextAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCreateOrConnectWithoutTextAnswersInput, Prisma.MaintenanceProtocolCreateOrConnectWithoutTextAnswersInput> = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutTextAnswersInputObjectSchema)])
}).strict();
export const MaintenanceProtocolCreateOrConnectWithoutTextAnswersInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutTextAnswersInputObjectSchema)])
}).strict();
