import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionUpdateWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionUpdateWithoutTextAnswersInput.schema';
import { MaintenanceQuestionUncheckedUpdateWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedUpdateWithoutTextAnswersInput.schema';
import { MaintenanceQuestionCreateWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionCreateWithoutTextAnswersInput.schema';
import { MaintenanceQuestionUncheckedCreateWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedCreateWithoutTextAnswersInput.schema';
import { MaintenanceQuestionWhereInputObjectSchema } from './MaintenanceQuestionWhereInput.schema'

export const MaintenanceQuestionUpsertWithoutTextAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUpsertWithoutTextAnswersInput, Prisma.MaintenanceQuestionUpsertWithoutTextAnswersInput> = z.object({
  update: z.union([z.lazy(() => MaintenanceQuestionUpdateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutTextAnswersInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutTextAnswersInputObjectSchema)]),
  where: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionUpsertWithoutTextAnswersInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => MaintenanceQuestionUpdateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutTextAnswersInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutTextAnswersInputObjectSchema)]),
  where: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional()
}).strict();
