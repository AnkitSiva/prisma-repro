import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateWithoutEquipmentInputObjectSchema } from './MaintenanceCreateWithoutEquipmentInput.schema';
import { MaintenanceUncheckedCreateWithoutEquipmentInputObjectSchema } from './MaintenanceUncheckedCreateWithoutEquipmentInput.schema';
import { MaintenanceCreateOrConnectWithoutEquipmentInputObjectSchema } from './MaintenanceCreateOrConnectWithoutEquipmentInput.schema';
import { MaintenanceCreateManyEquipmentInputEnvelopeObjectSchema } from './MaintenanceCreateManyEquipmentInputEnvelope.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema'

export const MaintenanceUncheckedCreateNestedManyWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceUncheckedCreateNestedManyWithoutEquipmentInput, Prisma.MaintenanceUncheckedCreateNestedManyWithoutEquipmentInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceCreateWithoutEquipmentInputObjectSchema).array(), z.lazy(() => MaintenanceUncheckedCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutEquipmentInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceCreateOrConnectWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceCreateOrConnectWithoutEquipmentInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceCreateManyEquipmentInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceUncheckedCreateNestedManyWithoutEquipmentInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceCreateWithoutEquipmentInputObjectSchema).array(), z.lazy(() => MaintenanceUncheckedCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutEquipmentInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceCreateOrConnectWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceCreateOrConnectWithoutEquipmentInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceCreateManyEquipmentInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
