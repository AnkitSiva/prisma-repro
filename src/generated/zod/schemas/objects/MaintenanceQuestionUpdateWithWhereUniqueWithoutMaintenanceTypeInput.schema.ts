import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './MaintenanceQuestionWhereUniqueInput.schema';
import { MaintenanceQuestionUpdateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionUpdateWithoutMaintenanceTypeInput.schema';
import { MaintenanceQuestionUncheckedUpdateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionUncheckedUpdateWithoutMaintenanceTypeInput.schema'

export const MaintenanceQuestionUpdateWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUpdateWithWhereUniqueWithoutMaintenanceTypeInput, Prisma.MaintenanceQuestionUpdateWithWhereUniqueWithoutMaintenanceTypeInput> = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceQuestionUpdateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutMaintenanceTypeInputObjectSchema)])
}).strict();
export const MaintenanceQuestionUpdateWithWhereUniqueWithoutMaintenanceTypeInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceQuestionUpdateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutMaintenanceTypeInputObjectSchema)])
}).strict();
