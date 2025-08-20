import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionUpdateWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionUpdateWithoutDateAnswersInput.schema';
import { MaintenanceQuestionUncheckedUpdateWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedUpdateWithoutDateAnswersInput.schema';
import { MaintenanceQuestionCreateWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionCreateWithoutDateAnswersInput.schema';
import { MaintenanceQuestionUncheckedCreateWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedCreateWithoutDateAnswersInput.schema';
import { MaintenanceQuestionWhereInputObjectSchema } from './MaintenanceQuestionWhereInput.schema'

export const MaintenanceQuestionUpsertWithoutDateAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUpsertWithoutDateAnswersInput, Prisma.MaintenanceQuestionUpsertWithoutDateAnswersInput> = z.object({
  update: z.union([z.lazy(() => MaintenanceQuestionUpdateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutDateAnswersInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutDateAnswersInputObjectSchema)]),
  where: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionUpsertWithoutDateAnswersInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => MaintenanceQuestionUpdateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutDateAnswersInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutDateAnswersInputObjectSchema)]),
  where: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).optional()
}).strict();
