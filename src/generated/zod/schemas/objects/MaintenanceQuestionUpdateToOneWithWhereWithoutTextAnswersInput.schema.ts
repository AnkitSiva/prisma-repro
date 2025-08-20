import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionWhereInputObjectSchema } from './MaintenanceQuestionWhereInput.schema';
import { MaintenanceQuestionUpdateWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionUpdateWithoutTextAnswersInput.schema';
import { MaintenanceQuestionUncheckedUpdateWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedUpdateWithoutTextAnswersInput.schema'

export const MaintenanceQuestionUpdateToOneWithWhereWithoutTextAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUpdateToOneWithWhereWithoutTextAnswersInput, Prisma.MaintenanceQuestionUpdateToOneWithWhereWithoutTextAnswersInput> = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceQuestionUpdateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutTextAnswersInputObjectSchema)])
}).strict();
export const MaintenanceQuestionUpdateToOneWithWhereWithoutTextAnswersInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceQuestionUpdateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutTextAnswersInputObjectSchema)])
}).strict();
