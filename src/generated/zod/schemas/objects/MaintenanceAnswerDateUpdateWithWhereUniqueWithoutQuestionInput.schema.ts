import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateWhereUniqueInputObjectSchema } from './MaintenanceAnswerDateWhereUniqueInput.schema';
import { MaintenanceAnswerDateUpdateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateUpdateWithoutQuestionInput.schema';
import { MaintenanceAnswerDateUncheckedUpdateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateUncheckedUpdateWithoutQuestionInput.schema'

export const MaintenanceAnswerDateUpdateWithWhereUniqueWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUpdateWithWhereUniqueWithoutQuestionInput, Prisma.MaintenanceAnswerDateUpdateWithWhereUniqueWithoutQuestionInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerDateUpdateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedUpdateWithoutQuestionInputObjectSchema)])
}).strict();
export const MaintenanceAnswerDateUpdateWithWhereUniqueWithoutQuestionInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerDateUpdateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedUpdateWithoutQuestionInputObjectSchema)])
}).strict();
