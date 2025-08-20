import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeUpdateWithoutQuestionsInputObjectSchema } from './MaintenanceTypeUpdateWithoutQuestionsInput.schema';
import { MaintenanceTypeUncheckedUpdateWithoutQuestionsInputObjectSchema } from './MaintenanceTypeUncheckedUpdateWithoutQuestionsInput.schema';
import { MaintenanceTypeCreateWithoutQuestionsInputObjectSchema } from './MaintenanceTypeCreateWithoutQuestionsInput.schema';
import { MaintenanceTypeUncheckedCreateWithoutQuestionsInputObjectSchema } from './MaintenanceTypeUncheckedCreateWithoutQuestionsInput.schema';
import { MaintenanceTypeWhereInputObjectSchema } from './MaintenanceTypeWhereInput.schema'

export const MaintenanceTypeUpsertWithoutQuestionsInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUpsertWithoutQuestionsInput, Prisma.MaintenanceTypeUpsertWithoutQuestionsInput> = z.object({
  update: z.union([z.lazy(() => MaintenanceTypeUpdateWithoutQuestionsInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateWithoutQuestionsInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutQuestionsInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutQuestionsInputObjectSchema)]),
  where: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeUpsertWithoutQuestionsInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => MaintenanceTypeUpdateWithoutQuestionsInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateWithoutQuestionsInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutQuestionsInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutQuestionsInputObjectSchema)]),
  where: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional()
}).strict();
