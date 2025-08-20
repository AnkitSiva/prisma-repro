import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionUpdateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionUpdateWithoutBooleanAnswersInput.schema';
import { MaintenanceQuestionUncheckedUpdateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedUpdateWithoutBooleanAnswersInput.schema';
import { MaintenanceQuestionCreateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionCreateWithoutBooleanAnswersInput.schema';
import { MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInput.schema';
import { MaintenanceQuestionWhereInputObjectSchema } from './MaintenanceQuestionWhereInput.schema'

export const MaintenanceQuestionUpsertWithoutBooleanAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUpsertWithoutBooleanAnswersInput, Prisma.MaintenanceQuestionUpsertWithoutBooleanAnswersInput> = z.object({
  update: z.union([z.lazy(() => MaintenanceQuestionUpdateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutBooleanAnswersInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInputObjectSchema)]),
  where: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionUpsertWithoutBooleanAnswersInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => MaintenanceQuestionUpdateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutBooleanAnswersInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInputObjectSchema)]),
  where: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional()
}).strict();
