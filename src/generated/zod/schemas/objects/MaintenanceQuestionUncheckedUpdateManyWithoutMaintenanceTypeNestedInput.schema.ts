import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionCreateWithoutMaintenanceTypeInput.schema';
import { MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInput.schema';
import { MaintenanceQuestionCreateOrConnectWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionCreateOrConnectWithoutMaintenanceTypeInput.schema';
import { MaintenanceQuestionUpsertWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionUpsertWithWhereUniqueWithoutMaintenanceTypeInput.schema';
import { MaintenanceQuestionCreateManyMaintenanceTypeInputEnvelopeObjectSchema } from './MaintenanceQuestionCreateManyMaintenanceTypeInputEnvelope.schema';
import { MaintenanceQuestionWhereUniqueInputObjectSchema } from './MaintenanceQuestionWhereUniqueInput.schema';
import { MaintenanceQuestionUpdateWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionUpdateWithWhereUniqueWithoutMaintenanceTypeInput.schema';
import { MaintenanceQuestionUpdateManyWithWhereWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionUpdateManyWithWhereWithoutMaintenanceTypeInput.schema';
import { MaintenanceQuestionScalarWhereInputObjectSchema } from './MaintenanceQuestionScalarWhereInput.schema'

export const MaintenanceQuestionUncheckedUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUncheckedUpdateManyWithoutMaintenanceTypeNestedInput, Prisma.MaintenanceQuestionUncheckedUpdateManyWithoutMaintenanceTypeNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema).array(), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceQuestionUpsertWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUpsertWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceQuestionCreateManyMaintenanceTypeInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceQuestionUpdateWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUpdateWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceQuestionUpdateManyWithWhereWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUpdateManyWithWhereWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceQuestionScalarWhereInputObjectSchema), z.lazy(() => MaintenanceQuestionScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceQuestionUncheckedUpdateManyWithoutMaintenanceTypeNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema).array(), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionCreateOrConnectWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceQuestionUpsertWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUpsertWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceQuestionCreateManyMaintenanceTypeInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceQuestionWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceQuestionUpdateWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUpdateWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceQuestionUpdateManyWithWhereWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionUpdateManyWithWhereWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceQuestionScalarWhereInputObjectSchema), z.lazy(() => MaintenanceQuestionScalarWhereInputObjectSchema).array()]).optional()
}).strict();
