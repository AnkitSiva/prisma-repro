import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeCreateWithoutEquipmentInputObjectSchema } from './MaintenanceTypeCreateWithoutEquipmentInput.schema';
import { MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema } from './MaintenanceTypeUncheckedCreateWithoutEquipmentInput.schema';
import { MaintenanceTypeCreateOrConnectWithoutEquipmentInputObjectSchema } from './MaintenanceTypeCreateOrConnectWithoutEquipmentInput.schema';
import { MaintenanceTypeCreateManyEquipmentInputEnvelopeObjectSchema } from './MaintenanceTypeCreateManyEquipmentInputEnvelope.schema';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './MaintenanceTypeWhereUniqueInput.schema'

export const MaintenanceTypeUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUncheckedCreateNestedManyWithoutEquipmentInput, Prisma.MaintenanceTypeUncheckedCreateNestedManyWithoutEquipmentInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeCreateWithoutEquipmentInputObjectSchema).array(), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceTypeCreateOrConnectWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeCreateOrConnectWithoutEquipmentInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceTypeCreateManyEquipmentInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceTypeUncheckedCreateNestedManyWithoutEquipmentInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeCreateWithoutEquipmentInputObjectSchema).array(), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceTypeCreateOrConnectWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeCreateOrConnectWithoutEquipmentInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceTypeCreateManyEquipmentInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
