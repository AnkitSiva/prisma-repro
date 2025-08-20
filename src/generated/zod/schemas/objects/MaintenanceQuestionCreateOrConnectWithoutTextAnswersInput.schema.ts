import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './MaintenanceQuestionWhereUniqueInput.schema';
import { MaintenanceQuestionCreateWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionCreateWithoutTextAnswersInput.schema';
import { MaintenanceQuestionUncheckedCreateWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedCreateWithoutTextAnswersInput.schema'

export const MaintenanceQuestionCreateOrConnectWithoutTextAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCreateOrConnectWithoutTextAnswersInput, Prisma.MaintenanceQuestionCreateOrConnectWithoutTextAnswersInput> = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutTextAnswersInputObjectSchema)])
}).strict();
export const MaintenanceQuestionCreateOrConnectWithoutTextAnswersInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutTextAnswersInputObjectSchema)])
}).strict();
