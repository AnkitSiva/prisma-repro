import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionCreateWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionCreateWithoutTextAnswersInput.schema';
import { MaintenanceQuestionUncheckedCreateWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedCreateWithoutTextAnswersInput.schema';
import { MaintenanceQuestionCreateOrConnectWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionCreateOrConnectWithoutTextAnswersInput.schema';
import { MaintenanceQuestionUpsertWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionUpsertWithoutTextAnswersInput.schema';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './MaintenanceQuestionWhereUniqueInput.schema';
import { MaintenanceQuestionUpdateToOneWithWhereWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionUpdateToOneWithWhereWithoutTextAnswersInput.schema';
import { MaintenanceQuestionUpdateWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionUpdateWithoutTextAnswersInput.schema';
import { MaintenanceQuestionUncheckedUpdateWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedUpdateWithoutTextAnswersInput.schema'

export const MaintenanceQuestionUpdateOneRequiredWithoutTextAnswersNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUpdateOneRequiredWithoutTextAnswersNestedInput, Prisma.MaintenanceQuestionUpdateOneRequiredWithoutTextAnswersNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutTextAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutTextAnswersInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceQuestionUpsertWithoutTextAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceQuestionUpdateToOneWithWhereWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUpdateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutTextAnswersInputObjectSchema)]).optional()
}).strict();
export const MaintenanceQuestionUpdateOneRequiredWithoutTextAnswersNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutTextAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutTextAnswersInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceQuestionUpsertWithoutTextAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceQuestionUpdateToOneWithWhereWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUpdateWithoutTextAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutTextAnswersInputObjectSchema)]).optional()
}).strict();
