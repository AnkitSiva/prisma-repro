import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextWhereUniqueInputObjectSchema } from './MaintenanceAnswerTextWhereUniqueInput.schema';
import { MaintenanceAnswerTextUpdateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextUpdateWithoutProtocolInput.schema';
import { MaintenanceAnswerTextUncheckedUpdateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextUncheckedUpdateWithoutProtocolInput.schema';
import { MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextUncheckedCreateWithoutProtocolInput.schema'

export const MaintenanceAnswerTextUpsertWithWhereUniqueWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUpsertWithWhereUniqueWithoutProtocolInput, Prisma.MaintenanceAnswerTextUpsertWithWhereUniqueWithoutProtocolInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceAnswerTextUpdateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedUpdateWithoutProtocolInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema)])
}).strict();
export const MaintenanceAnswerTextUpsertWithWhereUniqueWithoutProtocolInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceAnswerTextUpdateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedUpdateWithoutProtocolInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema)])
}).strict();
