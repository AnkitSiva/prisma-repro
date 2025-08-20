import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionCreateWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionCreateWithoutTextAnswersInput.schema';
import { MaintenanceQuestionUncheckedCreateWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedCreateWithoutTextAnswersInput.schema';
import { MaintenanceQuestionCreateOrConnectWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionCreateOrConnectWithoutTextAnswersInput.schema';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './MaintenanceQuestionWhereUniqueInput.schema'

export const MaintenanceQuestionCreateNestedOneWithoutTextAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCreateNestedOneWithoutTextAnswersInput, Prisma.MaintenanceQuestionCreateNestedOneWithoutTextAnswersInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutTextAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutTextAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionCreateNestedOneWithoutTextAnswersInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutTextAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutTextAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).optional()
}).strict();
