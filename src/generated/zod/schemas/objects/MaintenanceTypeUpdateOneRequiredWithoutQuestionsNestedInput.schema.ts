import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeCreateWithoutQuestionsInputObjectSchema } from './MaintenanceTypeCreateWithoutQuestionsInput.schema';
import { MaintenanceTypeUncheckedCreateWithoutQuestionsInputObjectSchema } from './MaintenanceTypeUncheckedCreateWithoutQuestionsInput.schema';
import { MaintenanceTypeCreateOrConnectWithoutQuestionsInputObjectSchema } from './MaintenanceTypeCreateOrConnectWithoutQuestionsInput.schema';
import { MaintenanceTypeUpsertWithoutQuestionsInputObjectSchema } from './MaintenanceTypeUpsertWithoutQuestionsInput.schema';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './MaintenanceTypeWhereUniqueInput.schema';
import { MaintenanceTypeUpdateToOneWithWhereWithoutQuestionsInputObjectSchema } from './MaintenanceTypeUpdateToOneWithWhereWithoutQuestionsInput.schema';
import { MaintenanceTypeUpdateWithoutQuestionsInputObjectSchema } from './MaintenanceTypeUpdateWithoutQuestionsInput.schema';
import { MaintenanceTypeUncheckedUpdateWithoutQuestionsInputObjectSchema } from './MaintenanceTypeUncheckedUpdateWithoutQuestionsInput.schema'

export const MaintenanceTypeUpdateOneRequiredWithoutQuestionsNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUpdateOneRequiredWithoutQuestionsNestedInput, Prisma.MaintenanceTypeUpdateOneRequiredWithoutQuestionsNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutQuestionsInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutQuestionsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceTypeCreateOrConnectWithoutQuestionsInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceTypeUpsertWithoutQuestionsInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceTypeUpdateToOneWithWhereWithoutQuestionsInputObjectSchema), z.lazy(() => MaintenanceTypeUpdateWithoutQuestionsInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateWithoutQuestionsInputObjectSchema)]).optional()
}).strict();
export const MaintenanceTypeUpdateOneRequiredWithoutQuestionsNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutQuestionsInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutQuestionsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceTypeCreateOrConnectWithoutQuestionsInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceTypeUpsertWithoutQuestionsInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceTypeUpdateToOneWithWhereWithoutQuestionsInputObjectSchema), z.lazy(() => MaintenanceTypeUpdateWithoutQuestionsInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateWithoutQuestionsInputObjectSchema)]).optional()
}).strict();
