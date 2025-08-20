import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateWithoutEquipmentInputObjectSchema } from './MaintenanceCreateWithoutEquipmentInput.schema';
import { MaintenanceUncheckedCreateWithoutEquipmentInputObjectSchema } from './MaintenanceUncheckedCreateWithoutEquipmentInput.schema';
import { MaintenanceCreateOrConnectWithoutEquipmentInputObjectSchema } from './MaintenanceCreateOrConnectWithoutEquipmentInput.schema';
import { MaintenanceUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema } from './MaintenanceUpsertWithWhereUniqueWithoutEquipmentInput.schema';
import { MaintenanceCreateManyEquipmentInputEnvelopeObjectSchema } from './MaintenanceCreateManyEquipmentInputEnvelope.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema } from './MaintenanceUpdateWithWhereUniqueWithoutEquipmentInput.schema';
import { MaintenanceUpdateManyWithWhereWithoutEquipmentInputObjectSchema } from './MaintenanceUpdateManyWithWhereWithoutEquipmentInput.schema';
import { MaintenanceScalarWhereInputObjectSchema } from './MaintenanceScalarWhereInput.schema'

export const MaintenanceUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceUncheckedUpdateManyWithoutEquipmentNestedInput, Prisma.MaintenanceUncheckedUpdateManyWithoutEquipmentNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceCreateWithoutEquipmentInputObjectSchema).array(), z.lazy(() => MaintenanceUncheckedCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutEquipmentInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceCreateOrConnectWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceCreateOrConnectWithoutEquipmentInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceCreateManyEquipmentInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceUpdateManyWithWhereWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUpdateManyWithWhereWithoutEquipmentInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceScalarWhereInputObjectSchema), z.lazy(() => MaintenanceScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceUncheckedUpdateManyWithoutEquipmentNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceCreateWithoutEquipmentInputObjectSchema).array(), z.lazy(() => MaintenanceUncheckedCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutEquipmentInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceCreateOrConnectWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceCreateOrConnectWithoutEquipmentInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceCreateManyEquipmentInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceUpdateManyWithWhereWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUpdateManyWithWhereWithoutEquipmentInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceScalarWhereInputObjectSchema), z.lazy(() => MaintenanceScalarWhereInputObjectSchema).array()]).optional()
}).strict();
