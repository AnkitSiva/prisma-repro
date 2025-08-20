import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './MaintenanceQuestionWhereUniqueInput.schema';
import { MaintenanceQuestionCreateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionCreateWithoutBooleanAnswersInput.schema';
import { MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInput.schema'

export const MaintenanceQuestionCreateOrConnectWithoutBooleanAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCreateOrConnectWithoutBooleanAnswersInput, Prisma.MaintenanceQuestionCreateOrConnectWithoutBooleanAnswersInput> = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInputObjectSchema)])
}).strict();
export const MaintenanceQuestionCreateOrConnectWithoutBooleanAnswersInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInputObjectSchema)])
}).strict();
