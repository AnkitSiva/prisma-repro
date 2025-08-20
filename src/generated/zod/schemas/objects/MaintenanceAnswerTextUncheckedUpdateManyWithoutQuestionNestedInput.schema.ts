import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextUncheckedCreateWithoutQuestionInput.schema';
import { MaintenanceAnswerTextCreateOrConnectWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextCreateOrConnectWithoutQuestionInput.schema';
import { MaintenanceAnswerTextUpsertWithWhereUniqueWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextUpsertWithWhereUniqueWithoutQuestionInput.schema';
import { MaintenanceAnswerTextCreateManyQuestionInputEnvelopeObjectSchema } from './MaintenanceAnswerTextCreateManyQuestionInputEnvelope.schema';
import { MaintenanceAnswerTextWhereUniqueInputObjectSchema } from './MaintenanceAnswerTextWhereUniqueInput.schema';
import { MaintenanceAnswerTextUpdateWithWhereUniqueWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextUpdateWithWhereUniqueWithoutQuestionInput.schema';
import { MaintenanceAnswerTextUpdateManyWithWhereWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextUpdateManyWithWhereWithoutQuestionInput.schema';
import { MaintenanceAnswerTextScalarWhereInputObjectSchema } from './MaintenanceAnswerTextScalarWhereInput.schema'

export const MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionNestedInput, Prisma.MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerTextCreateOrConnectWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateOrConnectWithoutQuestionInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceAnswerTextUpsertWithWhereUniqueWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUpsertWithWhereUniqueWithoutQuestionInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerTextCreateManyQuestionInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceAnswerTextUpdateWithWhereUniqueWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUpdateWithWhereUniqueWithoutQuestionInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceAnswerTextUpdateManyWithWhereWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUpdateManyWithWhereWithoutQuestionInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceAnswerTextUncheckedUpdateManyWithoutQuestionNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerTextCreateOrConnectWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateOrConnectWithoutQuestionInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceAnswerTextUpsertWithWhereUniqueWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUpsertWithWhereUniqueWithoutQuestionInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerTextCreateManyQuestionInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceAnswerTextUpdateWithWhereUniqueWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUpdateWithWhereUniqueWithoutQuestionInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceAnswerTextUpdateManyWithWhereWithoutQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUpdateManyWithWhereWithoutQuestionInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema).array()]).optional()
}).strict();
