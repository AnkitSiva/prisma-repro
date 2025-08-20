import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanScalarWhereInputObjectSchema } from './MaintenanceAnswerBooleanScalarWhereInput.schema';
import { MaintenanceAnswerBooleanUpdateManyMutationInputObjectSchema } from './MaintenanceAnswerBooleanUpdateManyMutationInput.schema';
import { MaintenanceAnswerBooleanUncheckedUpdateManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedUpdateManyWithoutQuestionInput.schema'

export const MaintenanceAnswerBooleanUpdateManyWithWhereWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUpdateManyWithWhereWithoutQuestionInput, Prisma.MaintenanceAnswerBooleanUpdateManyWithWhereWithoutQuestionInput> = z.object({
  where: z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateManyWithoutQuestionInputObjectSchema)])
}).strict();
export const MaintenanceAnswerBooleanUpdateManyWithWhereWithoutQuestionInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedUpdateManyWithoutQuestionInputObjectSchema)])
}).strict();
