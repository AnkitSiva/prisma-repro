import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanWhereUniqueInputObjectSchema } from './MaintenanceAnswerBooleanWhereUniqueInput.schema';
import { MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInput.schema'

export const MaintenanceAnswerBooleanCreateOrConnectWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanCreateOrConnectWithoutProtocolInput, Prisma.MaintenanceAnswerBooleanCreateOrConnectWithoutProtocolInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema)])
}).strict();
export const MaintenanceAnswerBooleanCreateOrConnectWithoutProtocolInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema)])
}).strict();
