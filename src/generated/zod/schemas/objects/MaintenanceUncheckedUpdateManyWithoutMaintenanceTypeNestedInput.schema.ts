import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceCreateWithoutMaintenanceTypeInput.schema';
import { MaintenanceUncheckedCreateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceUncheckedCreateWithoutMaintenanceTypeInput.schema';
import { MaintenanceCreateOrConnectWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceCreateOrConnectWithoutMaintenanceTypeInput.schema';
import { MaintenanceUpsertWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceUpsertWithWhereUniqueWithoutMaintenanceTypeInput.schema';
import { MaintenanceCreateManyMaintenanceTypeInputEnvelopeObjectSchema } from './MaintenanceCreateManyMaintenanceTypeInputEnvelope.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceUpdateWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceUpdateWithWhereUniqueWithoutMaintenanceTypeInput.schema';
import { MaintenanceUpdateManyWithWhereWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceUpdateManyWithWhereWithoutMaintenanceTypeInput.schema';
import { MaintenanceScalarWhereInputObjectSchema } from './MaintenanceScalarWhereInput.schema'

export const MaintenanceUncheckedUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceUncheckedUpdateManyWithoutMaintenanceTypeNestedInput, Prisma.MaintenanceUncheckedUpdateManyWithoutMaintenanceTypeNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceCreateWithoutMaintenanceTypeInputObjectSchema).array(), z.lazy(() => MaintenanceUncheckedCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceCreateOrConnectWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceCreateOrConnectWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceUpsertWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUpsertWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceCreateManyMaintenanceTypeInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceUpdateWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUpdateWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceUpdateManyWithWhereWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUpdateManyWithWhereWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceScalarWhereInputObjectSchema), z.lazy(() => MaintenanceScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceUncheckedUpdateManyWithoutMaintenanceTypeNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceCreateWithoutMaintenanceTypeInputObjectSchema).array(), z.lazy(() => MaintenanceUncheckedCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceCreateOrConnectWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceCreateOrConnectWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceUpsertWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUpsertWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceCreateManyMaintenanceTypeInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceUpdateWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUpdateWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceUpdateManyWithWhereWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUpdateManyWithWhereWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceScalarWhereInputObjectSchema), z.lazy(() => MaintenanceScalarWhereInputObjectSchema).array()]).optional()
}).strict();
