import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './MaintenanceQuestionWhereUniqueInput.schema';
import { MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionCreateWithoutMaintenanceTypeInput.schema';
import { MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInput.schema'

export const MaintenanceQuestionCreateOrConnectWithoutMaintenanceTypeInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCreateOrConnectWithoutMaintenanceTypeInput, Prisma.MaintenanceQuestionCreateOrConnectWithoutMaintenanceTypeInput> = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema)])
}).strict();
export const MaintenanceQuestionCreateOrConnectWithoutMaintenanceTypeInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema)])
}).strict();
