import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolCreateWithoutCreatedByInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutCreatedByInput.schema';
import { MaintenanceProtocolCreateOrConnectWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolCreateOrConnectWithoutCreatedByInput.schema';
import { MaintenanceProtocolUpsertWithWhereUniqueWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolUpsertWithWhereUniqueWithoutCreatedByInput.schema';
import { MaintenanceProtocolCreateManyCreatedByInputEnvelopeObjectSchema } from './MaintenanceProtocolCreateManyCreatedByInputEnvelope.schema';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolUpdateWithWhereUniqueWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolUpdateWithWhereUniqueWithoutCreatedByInput.schema';
import { MaintenanceProtocolUpdateManyWithWhereWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolUpdateManyWithWhereWithoutCreatedByInput.schema';
import { MaintenanceProtocolScalarWhereInputObjectSchema } from './MaintenanceProtocolScalarWhereInput.schema'

export const MaintenanceProtocolUncheckedUpdateManyWithoutCreatedByNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUncheckedUpdateManyWithoutCreatedByNestedInput, Prisma.MaintenanceProtocolUncheckedUpdateManyWithoutCreatedByNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateWithoutCreatedByInputObjectSchema).array(), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutCreatedByInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutCreatedByInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceProtocolUpsertWithWhereUniqueWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUpsertWithWhereUniqueWithoutCreatedByInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceProtocolCreateManyCreatedByInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateWithWhereUniqueWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUpdateWithWhereUniqueWithoutCreatedByInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceProtocolUpdateManyWithWhereWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUpdateManyWithWhereWithoutCreatedByInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema), z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceProtocolUncheckedUpdateManyWithoutCreatedByNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateWithoutCreatedByInputObjectSchema).array(), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutCreatedByInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutCreatedByInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceProtocolUpsertWithWhereUniqueWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUpsertWithWhereUniqueWithoutCreatedByInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceProtocolCreateManyCreatedByInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateWithWhereUniqueWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUpdateWithWhereUniqueWithoutCreatedByInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceProtocolUpdateManyWithWhereWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUpdateManyWithWhereWithoutCreatedByInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema), z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema).array()]).optional()
}).strict();
