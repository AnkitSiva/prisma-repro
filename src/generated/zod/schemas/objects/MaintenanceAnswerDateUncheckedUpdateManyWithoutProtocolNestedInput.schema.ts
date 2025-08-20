import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateUncheckedCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerDateCreateOrConnectWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateCreateOrConnectWithoutProtocolInput.schema';
import { MaintenanceAnswerDateUpsertWithWhereUniqueWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateUpsertWithWhereUniqueWithoutProtocolInput.schema';
import { MaintenanceAnswerDateCreateManyProtocolInputEnvelopeObjectSchema } from './MaintenanceAnswerDateCreateManyProtocolInputEnvelope.schema';
import { MaintenanceAnswerDateWhereUniqueInputObjectSchema } from './MaintenanceAnswerDateWhereUniqueInput.schema';
import { MaintenanceAnswerDateUpdateWithWhereUniqueWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateUpdateWithWhereUniqueWithoutProtocolInput.schema';
import { MaintenanceAnswerDateUpdateManyWithWhereWithoutProtocolInputObjectSchema } from './MaintenanceAnswerDateUpdateManyWithWhereWithoutProtocolInput.schema';
import { MaintenanceAnswerDateScalarWhereInputObjectSchema } from './MaintenanceAnswerDateScalarWhereInput.schema'

export const MaintenanceAnswerDateUncheckedUpdateManyWithoutProtocolNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUncheckedUpdateManyWithoutProtocolNestedInput, Prisma.MaintenanceAnswerDateUncheckedUpdateManyWithoutProtocolNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerDateCreateOrConnectWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateOrConnectWithoutProtocolInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceAnswerDateUpsertWithWhereUniqueWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUpsertWithWhereUniqueWithoutProtocolInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerDateCreateManyProtocolInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceAnswerDateUpdateWithWhereUniqueWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUpdateWithWhereUniqueWithoutProtocolInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceAnswerDateUpdateManyWithWhereWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUpdateManyWithWhereWithoutProtocolInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceAnswerDateUncheckedUpdateManyWithoutProtocolNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerDateCreateOrConnectWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateOrConnectWithoutProtocolInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceAnswerDateUpsertWithWhereUniqueWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUpsertWithWhereUniqueWithoutProtocolInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerDateCreateManyProtocolInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceAnswerDateUpdateWithWhereUniqueWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUpdateWithWhereUniqueWithoutProtocolInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceAnswerDateUpdateManyWithWhereWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateUpdateManyWithWhereWithoutProtocolInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema).array()]).optional()
}).strict();
