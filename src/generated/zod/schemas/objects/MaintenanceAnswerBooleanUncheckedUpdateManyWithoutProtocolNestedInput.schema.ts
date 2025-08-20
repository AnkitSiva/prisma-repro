import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInput.schema';
import { MaintenanceAnswerBooleanCreateOrConnectWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanCreateOrConnectWithoutProtocolInput.schema';
import { MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutProtocolInput.schema';
import { MaintenanceAnswerBooleanCreateManyProtocolInputEnvelopeObjectSchema } from './MaintenanceAnswerBooleanCreateManyProtocolInputEnvelope.schema';
import { MaintenanceAnswerBooleanWhereUniqueInputObjectSchema } from './MaintenanceAnswerBooleanWhereUniqueInput.schema';
import { MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutProtocolInput.schema';
import { MaintenanceAnswerBooleanUpdateManyWithWhereWithoutProtocolInputObjectSchema } from './MaintenanceAnswerBooleanUpdateManyWithWhereWithoutProtocolInput.schema';
import { MaintenanceAnswerBooleanScalarWhereInputObjectSchema } from './MaintenanceAnswerBooleanScalarWhereInput.schema'

export const MaintenanceAnswerBooleanUncheckedUpdateManyWithoutProtocolNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUncheckedUpdateManyWithoutProtocolNestedInput, Prisma.MaintenanceAnswerBooleanUncheckedUpdateManyWithoutProtocolNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateOrConnectWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateOrConnectWithoutProtocolInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutProtocolInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerBooleanCreateManyProtocolInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutProtocolInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateManyWithWhereWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUpdateManyWithWhereWithoutProtocolInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceAnswerBooleanUncheckedUpdateManyWithoutProtocolNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema).array(), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateOrConnectWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateOrConnectWithoutProtocolInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUpsertWithWhereUniqueWithoutProtocolInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAnswerBooleanCreateManyProtocolInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUpdateWithWhereUniqueWithoutProtocolInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceAnswerBooleanUpdateManyWithWhereWithoutProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanUpdateManyWithWhereWithoutProtocolInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema).array()]).optional()
}).strict();
