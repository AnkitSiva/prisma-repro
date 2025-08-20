import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionCreateWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionCreateWithoutDateAnswersInput.schema';
import { MaintenanceQuestionUncheckedCreateWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedCreateWithoutDateAnswersInput.schema';
import { MaintenanceQuestionCreateOrConnectWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionCreateOrConnectWithoutDateAnswersInput.schema';
import { MaintenanceQuestionUpsertWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionUpsertWithoutDateAnswersInput.schema';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './MaintenanceQuestionWhereUniqueInput.schema';
import { MaintenanceQuestionUpdateToOneWithWhereWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionUpdateToOneWithWhereWithoutDateAnswersInput.schema';
import { MaintenanceQuestionUpdateWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionUpdateWithoutDateAnswersInput.schema';
import { MaintenanceQuestionUncheckedUpdateWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionUncheckedUpdateWithoutDateAnswersInput.schema'

export const MaintenanceQuestionUpdateOneRequiredWithoutDateAnswersNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUpdateOneRequiredWithoutDateAnswersNestedInput, Prisma.MaintenanceQuestionUpdateOneRequiredWithoutDateAnswersNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutDateAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutDateAnswersInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceQuestionUpsertWithoutDateAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceQuestionUpdateToOneWithWhereWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUpdateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutDateAnswersInputObjectSchema)]).optional()
}).strict();
export const MaintenanceQuestionUpdateOneRequiredWithoutDateAnswersNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutDateAnswersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutDateAnswersInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceQuestionUpsertWithoutDateAnswersInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceQuestionUpdateToOneWithWhereWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUpdateWithoutDateAnswersInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutDateAnswersInputObjectSchema)]).optional()
}).strict();
