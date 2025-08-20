import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanWhereUniqueInputObjectSchema } from './MaintenanceAnswerBooleanWhereUniqueInput.schema';
import { MaintenanceAnswerBooleanUpdateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanUpdateWithoutQuestionInput.schema';
import { MaintenanceAnswerBooleanUncheckedUpdateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedUpdateWithoutQuestionInput.schema'

export const MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutQuestionInput, Prisma.MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutQuestionInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateWithoutQuestionInputObjectSchema)])
}).strict();
export const MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutQuestionInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateWithoutQuestionInputObjectSchema)])
}).strict();
