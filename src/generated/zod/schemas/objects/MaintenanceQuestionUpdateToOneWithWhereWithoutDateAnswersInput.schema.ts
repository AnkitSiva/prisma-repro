import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionWhereInputObjectSchema } from './MaintenanceQuestionWhereInput.schema';
import { MaintenanceQuestionUpdateWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionUpdateWithoutDateAnswersInput.schema';
import { MaintenanceQuestionUncheckedUpdateWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedUpdateWithoutDateAnswersInput.schema'

export const MaintenanceQuestionUpdateToOneWithWhereWithoutDateAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUpdateToOneWithWhereWithoutDateAnswersInput, Prisma.MaintenanceQuestionUpdateToOneWithWhereWithoutDateAnswersInput> = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceQuestionUpdateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutDateAnswersInputObjectSchema)])
}).strict();
export const MaintenanceQuestionUpdateToOneWithWhereWithoutDateAnswersInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceQuestionUpdateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutDateAnswersInputObjectSchema)])
}).strict();
