import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeWhereInputObjectSchema } from './MaintenanceTypeWhereInput.schema';
import { MaintenanceTypeUpdateWithoutQuestionsInputObjectSchema } from './MaintenanceTypeUpdateWithoutQuestionsInput.schema';
import { MaintenanceTypeUncheckedUpdateWithoutQuestionsInputObjectSchema } from './MaintenanceTypeUncheckedUpdateWithoutQuestionsInput.schema'

export const MaintenanceTypeUpdateToOneWithWhereWithoutQuestionsInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUpdateToOneWithWhereWithoutQuestionsInput, Prisma.MaintenanceTypeUpdateToOneWithWhereWithoutQuestionsInput> = z.object({
  where: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceTypeUpdateWithoutQuestionsInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateWithoutQuestionsInputObjectSchema)])
}).strict();
export const MaintenanceTypeUpdateToOneWithWhereWithoutQuestionsInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceTypeUpdateWithoutQuestionsInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateWithoutQuestionsInputObjectSchema)])
}).strict();
