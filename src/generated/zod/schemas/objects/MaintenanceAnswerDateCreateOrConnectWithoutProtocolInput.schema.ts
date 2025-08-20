import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateWhereUniqueInputObjectSchema } from './MaintenanceAnswerDateWhereUniqueInput.schema';
import { MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateUncheckedCreateWithoutProtocolInput.schema'

export const MaintenanceAnswerDateCreateOrConnectWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateCreateOrConnectWithoutProtocolInput, Prisma.MaintenanceAnswerDateCreateOrConnectWithoutProtocolInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema)])
}).strict();
export const MaintenanceAnswerDateCreateOrConnectWithoutProtocolInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema)])
}).strict();
