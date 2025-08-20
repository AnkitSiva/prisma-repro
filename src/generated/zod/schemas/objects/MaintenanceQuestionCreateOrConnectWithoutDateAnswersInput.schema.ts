import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './MaintenanceQuestionWhereUniqueInput.schema';
import { MaintenanceQuestionCreateWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionCreateWithoutDateAnswersInput.schema';
import { MaintenanceQuestionUncheckedCreateWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedCreateWithoutDateAnswersInput.schema'

export const MaintenanceQuestionCreateOrConnectWithoutDateAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCreateOrConnectWithoutDateAnswersInput, Prisma.MaintenanceQuestionCreateOrConnectWithoutDateAnswersInput> = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutDateAnswersInputObjectSchema)])
}).strict();
export const MaintenanceQuestionCreateOrConnectWithoutDateAnswersInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutDateAnswersInputObjectSchema)])
}).strict();
