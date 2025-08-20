import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionCreateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionCreateWithoutBooleanAnswersInput.schema';
import { MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInput.schema';
import { MaintenanceQuestionCreateOrConnectWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionCreateOrConnectWithoutBooleanAnswersInput.schema';
import { MaintenanceQuestionUpsertWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionUpsertWithoutBooleanAnswersInput.schema';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './MaintenanceQuestionWhereUniqueInput.schema';
import { MaintenanceQuestionUpdateToOneWithWhereWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionUpdateToOneWithWhereWithoutBooleanAnswersInput.schema';
import { MaintenanceQuestionUpdateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionUpdateWithoutBooleanAnswersInput.schema';
import { MaintenanceQuestionUncheckedUpdateWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedUpdateWithoutBooleanAnswersInput.schema'

export const MaintenanceQuestionUpdateOneRequiredWithoutBooleanAnswersNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUpdateOneRequiredWithoutBooleanAnswersNestedInput, Prisma.MaintenanceQuestionUpdateOneRequiredWithoutBooleanAnswersNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutBooleanAnswersInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceQuestionUpsertWithoutBooleanAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceQuestionUpdateToOneWithWhereWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUpdateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutBooleanAnswersInputObjectSchema)]).optional()
}).strict();
export const MaintenanceQuestionUpdateOneRequiredWithoutBooleanAnswersNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutBooleanAnswersInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceQuestionUpsertWithoutBooleanAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceQuestionUpdateToOneWithWhereWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUpdateWithoutBooleanAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutBooleanAnswersInputObjectSchema)]).optional()
}).strict();
