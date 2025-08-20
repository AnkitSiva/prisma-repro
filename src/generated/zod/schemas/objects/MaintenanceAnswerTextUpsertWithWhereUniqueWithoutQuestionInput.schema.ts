import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextWhereUniqueInputObjectSchema } from './MaintenanceAnswerTextWhereUniqueInput.schema';
import { MaintenanceAnswerTextUpdateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextUpdateWithoutQuestionInput.schema';
import { MaintenanceAnswerTextUncheckedUpdateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextUncheckedUpdateWithoutQuestionInput.schema';
import { MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextUncheckedCreateWithoutQuestionInput.schema'

export const MaintenanceAnswerTextUpsertWithWhereUniqueWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUpsertWithWhereUniqueWithoutQuestionInput, Prisma.MaintenanceAnswerTextUpsertWithWhereUniqueWithoutQuestionInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceAnswerTextUpdateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedUpdateWithoutQuestionInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema)])
}).strict();
export const MaintenanceAnswerTextUpsertWithWhereUniqueWithoutQuestionInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceAnswerTextUpdateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedUpdateWithoutQuestionInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema)])
}).strict();
