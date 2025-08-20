import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionCreateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionCreateWithoutBooleanAnswersInput.schema';
import { MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInput.schema';
import { MaintenanceQuestionCreateOrConnectWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionCreateOrConnectWithoutBooleanAnswersInput.schema';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './MaintenanceQuestionWhereUniqueInput.schema'

export const MaintenanceQuestionCreateNestedOneWithoutBooleanAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCreateNestedOneWithoutBooleanAnswersInput, Prisma.MaintenanceQuestionCreateNestedOneWithoutBooleanAnswersInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutBooleanAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionCreateNestedOneWithoutBooleanAnswersInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutBooleanAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).optional()
}).strict();
