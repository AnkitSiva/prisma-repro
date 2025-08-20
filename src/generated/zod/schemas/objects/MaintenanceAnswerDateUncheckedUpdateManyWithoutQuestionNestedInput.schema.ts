import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateUncheckedCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerDateCreateOrConnectWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateCreateOrConnectWithoutQuestionInput.schema';
import { MaintenanceAnswerDateUpsertWithWhereUniqueWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateUpsertWithWhereUniqueWithoutQuestionInput.schema';
import { MaintenanceAnswerDateCreateManyQuestionInputEnvelopeObjectSchema } from './MaintenanceAnswerDateCreateManyQuestionInputEnvelope.schema';
import { MaintenanceAnswerDateWhereUniqueInputObjectSchema } from './MaintenanceAnswerDateWhereUniqueInput.schema';
import { MaintenanceAnswerDateUpdateWithWhereUniqueWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateUpdateWithWhereUniqueWithoutQuestionInput.schema';
import { MaintenanceAnswerDateUpdateManyWithWhereWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateUpdateManyWithWhereWithoutQuestionInput.schema';
import { MaintenanceAnswerDateScalarWhereInputObjectSchema } from './MaintenanceAnswerDateScalarWhereInput.schema'

export const MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionNestedInput, Prisma.MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerDateCreateOrConnectWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateOrConnectWithoutQuestionInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceAnswerDateUpsertWithWhereUniqueWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUpsertWithWhereUniqueWithoutQuestionInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerDateCreateManyQuestionInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceAnswerDateUpdateWithWhereUniqueWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUpdateWithWhereUniqueWithoutQuestionInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceAnswerDateUpdateManyWithWhereWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUpdateManyWithWhereWithoutQuestionInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceAnswerDateUncheckedUpdateManyWithoutQuestionNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerDateCreateOrConnectWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateOrConnectWithoutQuestionInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceAnswerDateUpsertWithWhereUniqueWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUpsertWithWhereUniqueWithoutQuestionInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerDateCreateManyQuestionInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceAnswerDateUpdateWithWhereUniqueWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUpdateWithWhereUniqueWithoutQuestionInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceAnswerDateUpdateManyWithWhereWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUpdateManyWithWhereWithoutQuestionInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema).array()]).optional()
}).strict();
