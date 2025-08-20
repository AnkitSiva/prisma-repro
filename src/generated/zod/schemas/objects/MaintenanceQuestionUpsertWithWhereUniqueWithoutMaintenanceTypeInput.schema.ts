import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './MaintenanceQuestionWhereUniqueInput.schema';
import { MaintenanceQuestionUpdateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionUpdateWithoutMaintenanceTypeInput.schema';
import { MaintenanceQuestionUncheckedUpdateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionUncheckedUpdateWithoutMaintenanceTypeInput.schema';
import { MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionCreateWithoutMaintenanceTypeInput.schema';
import { MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInput.schema'

export const MaintenanceQuestionUpsertWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUpsertWithWhereUniqueWithoutMaintenanceTypeInput, Prisma.MaintenanceQuestionUpsertWithWhereUniqueWithoutMaintenanceTypeInput> = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceQuestionUpdateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutMaintenanceTypeInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema)])
}).strict();
export const MaintenanceQuestionUpsertWithWhereUniqueWithoutMaintenanceTypeInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceQuestionUpdateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedUpdateWithoutMaintenanceTypeInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema)])
}).strict();
