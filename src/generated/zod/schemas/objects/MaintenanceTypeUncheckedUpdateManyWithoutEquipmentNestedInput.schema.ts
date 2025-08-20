import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeCreateWithoutEquipmentInputObjectSchema } from './MaintenanceTypeCreateWithoutEquipmentInput.schema';
import { MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema } from './MaintenanceTypeUncheckedCreateWithoutEquipmentInput.schema';
import { MaintenanceTypeCreateOrConnectWithoutEquipmentInputObjectSchema } from './MaintenanceTypeCreateOrConnectWithoutEquipmentInput.schema';
import { MaintenanceTypeUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema } from './MaintenanceTypeUpsertWithWhereUniqueWithoutEquipmentInput.schema';
import { MaintenanceTypeCreateManyEquipmentInputEnvelopeObjectSchema } from './MaintenanceTypeCreateManyEquipmentInputEnvelope.schema';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './MaintenanceTypeWhereUniqueInput.schema';
import { MaintenanceTypeUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema } from './MaintenanceTypeUpdateWithWhereUniqueWithoutEquipmentInput.schema';
import { MaintenanceTypeUpdateManyWithWhereWithoutEquipmentInputObjectSchema } from './MaintenanceTypeUpdateManyWithWhereWithoutEquipmentInput.schema';
import { MaintenanceTypeScalarWhereInputObjectSchema } from './MaintenanceTypeScalarWhereInput.schema'

export const MaintenanceTypeUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUncheckedUpdateManyWithoutEquipmentNestedInput, Prisma.MaintenanceTypeUncheckedUpdateManyWithoutEquipmentNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeCreateWithoutEquipmentInputObjectSchema).array(), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceTypeCreateOrConnectWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeCreateOrConnectWithoutEquipmentInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceTypeUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceTypeCreateManyEquipmentInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceTypeUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceTypeUpdateManyWithWhereWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUpdateManyWithWhereWithoutEquipmentInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceTypeScalarWhereInputObjectSchema), z.lazy(() => MaintenanceTypeScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceTypeUncheckedUpdateManyWithoutEquipmentNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeCreateWithoutEquipmentInputObjectSchema).array(), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceTypeCreateOrConnectWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeCreateOrConnectWithoutEquipmentInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceTypeUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceTypeCreateManyEquipmentInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceTypeUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceTypeUpdateManyWithWhereWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUpdateManyWithWhereWithoutEquipmentInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceTypeScalarWhereInputObjectSchema), z.lazy(() => MaintenanceTypeScalarWhereInputObjectSchema).array()]).optional()
}).strict();
