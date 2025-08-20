import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateScalarWhereInputObjectSchema } from './MaintenanceAnswerDateScalarWhereInput.schema';
import { MaintenanceAnswerDateUpdateManyMutationInputObjectSchema } from './MaintenanceAnswerDateUpdateManyMutationInput.schema';
import { MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionInput.schema'

export const MaintenanceAnswerDateUpdateManyWithWhereWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUpdateManyWithWhereWithoutQuestionInput, Prisma.MaintenanceAnswerDateUpdateManyWithWhereWithoutQuestionInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerDateUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionInputObjectSchema)])
}).strict();
export const MaintenanceAnswerDateUpdateManyWithWhereWithoutQuestionInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerDateUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionInputObjectSchema)])
}).strict();
