import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanWhereUniqueInputObjectSchema } from './MaintenanceAnswerBooleanWhereUniqueInput.schema';
import { MaintenanceAnswerBooleanUpdateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanUpdateWithoutProtocolInput.schema';
import { MaintenanceAnswerBooleanUncheckedUpdateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedUpdateWithoutProtocolInput.schema';
import { MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInput.schema'

export const MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutProtocolInput, Prisma.MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutProtocolInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateWithoutProtocolInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema)])
}).strict();
export const MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutProtocolInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateWithoutProtocolInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema)])
}).strict();
