import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionCreateWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionCreateWithoutDateAnswersInput.schema';
import { MaintenanceQuestionUncheckedCreateWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedCreateWithoutDateAnswersInput.schema';
import { MaintenanceQuestionCreateOrConnectWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionCreateOrConnectWithoutDateAnswersInput.schema';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './MaintenanceQuestionWhereUniqueInput.schema'

export const MaintenanceQuestionCreateNestedOneWithoutDateAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCreateNestedOneWithoutDateAnswersInput, Prisma.MaintenanceQuestionCreateNestedOneWithoutDateAnswersInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutDateAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutDateAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionCreateNestedOneWithoutDateAnswersInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutDateAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutDateAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).optional()
}).strict();
