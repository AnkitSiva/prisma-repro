import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './MaintenanceTypeWhereUniqueInput.schema';
import { MaintenanceTypeCreateWithoutQuestionsInputObjectSchema } from './MaintenanceTypeCreateWithoutQuestionsInput.schema';
import { MaintenanceTypeUncheckedCreateWithoutQuestionsInputObjectSchema } from './MaintenanceTypeUncheckedCreateWithoutQuestionsInput.schema'

export const MaintenanceTypeCreateOrConnectWithoutQuestionsInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeCreateOrConnectWithoutQuestionsInput, Prisma.MaintenanceTypeCreateOrConnectWithoutQuestionsInput> = z.object({
  where: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutQuestionsInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutQuestionsInputObjectSchema)])
}).strict();
export const MaintenanceTypeCreateOrConnectWithoutQuestionsInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutQuestionsInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutQuestionsInputObjectSchema)])
}).strict();
