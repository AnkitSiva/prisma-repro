import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextWhereUniqueInputObjectSchema } from './MaintenanceAnswerTextWhereUniqueInput.schema';
import { MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextUncheckedCreateWithoutProtocolInput.schema'

export const MaintenanceAnswerTextCreateOrConnectWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextCreateOrConnectWithoutProtocolInput, Prisma.MaintenanceAnswerTextCreateOrConnectWithoutProtocolInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema)])
}).strict();
export const MaintenanceAnswerTextCreateOrConnectWithoutProtocolInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema)])
}).strict();
