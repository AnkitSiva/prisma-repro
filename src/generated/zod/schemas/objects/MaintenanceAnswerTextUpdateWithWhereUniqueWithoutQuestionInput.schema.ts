import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextWhereUniqueInputObjectSchema } from './MaintenanceAnswerTextWhereUniqueInput.schema';
import { MaintenanceAnswerTextUpdateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextUpdateWithoutQuestionInput.schema';
import { MaintenanceAnswerTextUncheckedUpdateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextUncheckedUpdateWithoutQuestionInput.schema'

export const MaintenanceAnswerTextUpdateWithWhereUniqueWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUpdateWithWhereUniqueWithoutQuestionInput, Prisma.MaintenanceAnswerTextUpdateWithWhereUniqueWithoutQuestionInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerTextUpdateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedUpdateWithoutQuestionInputObjectSchema)])
}).strict();
export const MaintenanceAnswerTextUpdateWithWhereUniqueWithoutQuestionInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerTextUpdateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedUpdateWithoutQuestionInputObjectSchema)])
}).strict();
