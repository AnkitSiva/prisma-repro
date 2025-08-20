import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateWhereUniqueInputObjectSchema } from './MaintenanceAnswerDateWhereUniqueInput.schema';
import { MaintenanceAnswerDateUpdateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateUpdateWithoutProtocolInput.schema';
import { MaintenanceAnswerDateUncheckedUpdateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateUncheckedUpdateWithoutProtocolInput.schema';
import { MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateUncheckedCreateWithoutProtocolInput.schema'

export const MaintenanceAnswerDateUpsertWithWhereUniqueWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUpsertWithWhereUniqueWithoutProtocolInput, Prisma.MaintenanceAnswerDateUpsertWithWhereUniqueWithoutProtocolInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceAnswerDateUpdateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedUpdateWithoutProtocolInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema)])
}).strict();
export const MaintenanceAnswerDateUpsertWithWhereUniqueWithoutProtocolInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceAnswerDateUpdateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedUpdateWithoutProtocolInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema)])
}).strict();
