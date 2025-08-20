import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerBooleanCreateOrConnectWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanCreateOrConnectWithoutQuestionInput.schema';
import { MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutQuestionInput.schema';
import { MaintenanceAnswerBooleanCreateManyQuestionInputEnvelopeObjectSchema } from './MaintenanceAnswerBooleanCreateManyQuestionInputEnvelope.schema';
import { MaintenanceAnswerBooleanWhereUniqueInputObjectSchema } from './MaintenanceAnswerBooleanWhereUniqueInput.schema';
import { MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutQuestionInput.schema';
import { MaintenanceAnswerBooleanUpdateManyWithWhereWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanUpdateManyWithWhereWithoutQuestionInput.schema';
import { MaintenanceAnswerBooleanScalarWhereInputObjectSchema } from './MaintenanceAnswerBooleanScalarWhereInput.schema'

export const MaintenanceAnswerBooleanUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUncheckedUpdateManyWithoutQuestionNestedInput, Prisma.MaintenanceAnswerBooleanUncheckedUpdateManyWithoutQuestionNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateOrConnectWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateOrConnectWithoutQuestionInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutQuestionInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerBooleanCreateManyQuestionInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutQuestionInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateManyWithWhereWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUpdateManyWithWhereWithoutQuestionInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceAnswerBooleanUncheckedUpdateManyWithoutQuestionNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateOrConnectWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateOrConnectWithoutQuestionInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutQuestionInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerBooleanCreateManyQuestionInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutQuestionInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateManyWithWhereWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUpdateManyWithWhereWithoutQuestionInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema).array()]).optional()
}).strict();
