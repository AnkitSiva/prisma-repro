import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceCreateWithoutMaintenanceTypeInput.schema';
import { MaintenanceUncheckedCreateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceUncheckedCreateWithoutMaintenanceTypeInput.schema';
import { MaintenanceCreateOrConnectWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceCreateOrConnectWithoutMaintenanceTypeInput.schema';
import { MaintenanceCreateManyMaintenanceTypeInputEnvelopeObjectSchema } from './MaintenanceCreateManyMaintenanceTypeInputEnvelope.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema'

export const MaintenanceUncheckedCreateNestedManyWithoutMaintenanceTypeInputObjectSchema: z.ZodType<Prisma.MaintenanceUncheckedCreateNestedManyWithoutMaintenanceTypeInput, Prisma.MaintenanceUncheckedCreateNestedManyWithoutMaintenanceTypeInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceCreateWithoutMaintenanceTypeInputObjectSchema).array(), z.lazy(() => MaintenanceUncheckedCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceCreateOrConnectWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceCreateOrConnectWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceCreateManyMaintenanceTypeInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceUncheckedCreateNestedManyWithoutMaintenanceTypeInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceCreateWithoutMaintenanceTypeInputObjectSchema).array(), z.lazy(() => MaintenanceUncheckedCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceCreateOrConnectWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceCreateOrConnectWithoutMaintenanceTypeInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceCreateManyMaintenanceTypeInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
