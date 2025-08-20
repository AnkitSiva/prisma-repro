import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanWhereUniqueInputObjectSchema } from './MaintenanceAnswerBooleanWhereUniqueInput.schema';
import { MaintenanceAnswerBooleanUpdateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanUpdateWithoutQuestionInput.schema';
import { MaintenanceAnswerBooleanUncheckedUpdateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedUpdateWithoutQuestionInput.schema';
import { MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInput.schema'

export const MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutQuestionInput, Prisma.MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutQuestionInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateWithoutQuestionInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema)])
}).strict();
export const MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutQuestionInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateWithoutQuestionInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema)])
}).strict();
