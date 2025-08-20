import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionCreateWithoutMaintenanceTypeInput.schema';
import { MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInput.schema';
import { MaintenanceQuestionCreateOrConnectWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionCreateOrConnectWithoutMaintenanceTypeInput.schema';
import { MaintenanceQuestionCreateManyMaintenanceTypeInputEnvelopeObjectSchema } from './MaintenanceQuestionCreateManyMaintenanceTypeInputEnvelope.schema';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './MaintenanceQuestionWhereUniqueInput.schema'

export const MaintenanceQuestionUncheckedCreateNestedManyWithoutMaintenanceTypeInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUncheckedCreateNestedManyWithoutMaintenanceTypeInput, Prisma.MaintenanceQuestionUncheckedCreateNestedManyWithoutMaintenanceTypeInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema).array(), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceQuestionCreateManyMaintenanceTypeInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceQuestionUncheckedCreateNestedManyWithoutMaintenanceTypeInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema).array(), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceQuestionCreateManyMaintenanceTypeInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
