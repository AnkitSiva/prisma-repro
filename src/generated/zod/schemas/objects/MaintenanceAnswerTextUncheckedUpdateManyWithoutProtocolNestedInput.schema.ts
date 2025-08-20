import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextUncheckedCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerTextCreateOrConnectWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextCreateOrConnectWithoutProtocolInput.schema';
import { MaintenanceAnswerTextUpsertWithWhereUniqueWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextUpsertWithWhereUniqueWithoutProtocolInput.schema';
import { MaintenanceAnswerTextCreateManyProtocolInputEnvelopeObjectSchema } from './MaintenanceAnswerTextCreateManyProtocolInputEnvelope.schema';
import { MaintenanceAnswerTextWhereUniqueInputObjectSchema } from './MaintenanceAnswerTextWhereUniqueInput.schema';
import { MaintenanceAnswerTextUpdateWithWhereUniqueWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextUpdateWithWhereUniqueWithoutProtocolInput.schema';
import { MaintenanceAnswerTextUpdateManyWithWhereWithoutProtocolInputObjectSchema } from './MaintenanceAnswerTextUpdateManyWithWhereWithoutProtocolInput.schema';
import { MaintenanceAnswerTextScalarWhereInputObjectSchema } from './MaintenanceAnswerTextScalarWhereInput.schema'

export const MaintenanceAnswerTextUncheckedUpdateManyWithoutProtocolNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUncheckedUpdateManyWithoutProtocolNestedInput, Prisma.MaintenanceAnswerTextUncheckedUpdateManyWithoutProtocolNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerTextCreateOrConnectWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateOrConnectWithoutProtocolInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceAnswerTextUpsertWithWhereUniqueWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUpsertWithWhereUniqueWithoutProtocolInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerTextCreateManyProtocolInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceAnswerTextUpdateWithWhereUniqueWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUpdateWithWhereUniqueWithoutProtocolInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceAnswerTextUpdateManyWithWhereWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUpdateManyWithWhereWithoutProtocolInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceAnswerTextUncheckedUpdateManyWithoutProtocolNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerTextCreateOrConnectWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateOrConnectWithoutProtocolInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceAnswerTextUpsertWithWhereUniqueWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUpsertWithWhereUniqueWithoutProtocolInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerTextCreateManyProtocolInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceAnswerTextUpdateWithWhereUniqueWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUpdateWithWhereUniqueWithoutProtocolInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceAnswerTextUpdateManyWithWhereWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextUpdateManyWithWhereWithoutProtocolInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema).array()]).optional()
}).strict();
