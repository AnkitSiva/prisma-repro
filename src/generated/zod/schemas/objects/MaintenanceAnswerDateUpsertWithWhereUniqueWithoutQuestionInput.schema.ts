import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateWhereUniqueInputObjectSchema } from './MaintenanceAnswerDateWhereUniqueInput.schema';
import { MaintenanceAnswerDateUpdateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateUpdateWithoutQuestionInput.schema';
import { MaintenanceAnswerDateUncheckedUpdateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateUncheckedUpdateWithoutQuestionInput.schema';
import { MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateUncheckedCreateWithoutQuestionInput.schema'

export const MaintenanceAnswerDateUpsertWithWhereUniqueWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUpsertWithWhereUniqueWithoutQuestionInput, Prisma.MaintenanceAnswerDateUpsertWithWhereUniqueWithoutQuestionInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceAnswerDateUpdateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedUpdateWithoutQuestionInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema)])
}).strict();
export const MaintenanceAnswerDateUpsertWithWhereUniqueWithoutQuestionInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceAnswerDateUpdateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedUpdateWithoutQuestionInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema)])
}).strict();
