import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolCreateWithoutMaintenanceInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutMaintenanceInput.schema';
import { MaintenanceProtocolCreateOrConnectWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolCreateOrConnectWithoutMaintenanceInput.schema';
import { MaintenanceProtocolUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolUpsertWithWhereUniqueWithoutMaintenanceInput.schema';
import { MaintenanceProtocolCreateManyMaintenanceInputEnvelopeObjectSchema } from './MaintenanceProtocolCreateManyMaintenanceInputEnvelope.schema';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolUpdateWithWhereUniqueWithoutMaintenanceInput.schema';
import { MaintenanceProtocolUpdateManyWithWhereWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolUpdateManyWithWhereWithoutMaintenanceInput.schema';
import { MaintenanceProtocolScalarWhereInputObjectSchema } from './MaintenanceProtocolScalarWhereInput.schema'

export const MaintenanceProtocolUncheckedUpdateManyWithoutMaintenanceNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUncheckedUpdateManyWithoutMaintenanceNestedInput, Prisma.MaintenanceProtocolUncheckedUpdateManyWithoutMaintenanceNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema).array(), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutMaintenanceInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceProtocolUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceProtocolCreateManyMaintenanceInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceProtocolUpdateManyWithWhereWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUpdateManyWithWhereWithoutMaintenanceInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema), z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceProtocolUncheckedUpdateManyWithoutMaintenanceNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema).array(), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateOrConnectWithoutMaintenanceInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceProtocolUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceProtocolCreateManyMaintenanceInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceProtocolUpdateManyWithWhereWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUpdateManyWithWhereWithoutMaintenanceInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema), z.lazy(() => MaintenanceProtocolScalarWhereInputObjectSchema).array()]).optional()
}).strict();
