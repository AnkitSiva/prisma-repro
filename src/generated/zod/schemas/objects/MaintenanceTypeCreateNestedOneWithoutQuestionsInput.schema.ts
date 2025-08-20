import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeCreateWithoutQuestionsInputObjectSchema } from './MaintenanceTypeCreateWithoutQuestionsInput.schema';
import { MaintenanceTypeUncheckedCreateWithoutQuestionsInputObjectSchema } from './MaintenanceTypeUncheckedCreateWithoutQuestionsInput.schema';
import { MaintenanceTypeCreateOrConnectWithoutQuestionsInputObjectSchema } from './MaintenanceTypeCreateOrConnectWithoutQuestionsInput.schema';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './MaintenanceTypeWhereUniqueInput.schema'

export const MaintenanceTypeCreateNestedOneWithoutQuestionsInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeCreateNestedOneWithoutQuestionsInput, Prisma.MaintenanceTypeCreateNestedOneWithoutQuestionsInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutQuestionsInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutQuestionsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceTypeCreateOrConnectWithoutQuestionsInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeCreateNestedOneWithoutQuestionsInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutQuestionsInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutQuestionsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceTypeCreateOrConnectWithoutQuestionsInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).optional()
}).strict();
