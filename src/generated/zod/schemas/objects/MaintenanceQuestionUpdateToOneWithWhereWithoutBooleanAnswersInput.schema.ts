import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionWhereInputObjectSchema } from './MaintenanceQuestionWhereInput.schema';
import { MaintenanceQuestionUpdateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionUpdateWithoutBooleanAnswersInput.schema';
import { MaintenanceQuestionUncheckedUpdateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedUpdateWithoutBooleanAnswersInput.schema'

export const MaintenanceQuestionUpdateToOneWithWhereWithoutBooleanAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUpdateToOneWithWhereWithoutBooleanAnswersInput, Prisma.MaintenanceQuestionUpdateToOneWithWhereWithoutBooleanAnswersInput> = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceQuestionUpdateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutBooleanAnswersInputObjectSchema)])
}).strict();
export const MaintenanceQuestionUpdateToOneWithWhereWithoutBooleanAnswersInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceQuestionUpdateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutBooleanAnswersInputObjectSchema)])
}).strict();
