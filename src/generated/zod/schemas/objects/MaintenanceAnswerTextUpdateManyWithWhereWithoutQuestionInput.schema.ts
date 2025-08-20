import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextScalarWhereInputObjectSchema } from './MaintenanceAnswerTextScalarWhereInput.schema';
import { MaintenanceAnswerTextUpdateManyMutationInputObjectSchema } from './MaintenanceAnswerTextUpdateManyMutationInput.schema';
import { MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionInput.schema'

export const MaintenanceAnswerTextUpdateManyWithWhereWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUpdateManyWithWhereWithoutQuestionInput, Prisma.MaintenanceAnswerTextUpdateManyWithWhereWithoutQuestionInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerTextUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionInputObjectSchema)])
}).strict();
export const MaintenanceAnswerTextUpdateManyWithWhereWithoutQuestionInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerTextUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionInputObjectSchema)])
}).strict();
