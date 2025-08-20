import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateWithoutAssignedToInputObjectSchema } from './MaintenanceCreateWithoutAssignedToInput.schema';
import { MaintenanceUncheckedCreateWithoutAssignedToInputObjectSchema } from './MaintenanceUncheckedCreateWithoutAssignedToInput.schema';
import { MaintenanceCreateOrConnectWithoutAssignedToInputObjectSchema } from './MaintenanceCreateOrConnectWithoutAssignedToInput.schema';
import { MaintenanceCreateManyAssignedToInputEnvelopeObjectSchema } from './MaintenanceCreateManyAssignedToInputEnvelope.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema'

export const MaintenanceCreateNestedManyWithoutAssignedToInputObjectSchema: z.ZodType<Prisma.MaintenanceCreateNestedManyWithoutAssignedToInput, Prisma.MaintenanceCreateNestedManyWithoutAssignedToInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceCreateWithoutAssignedToInputObjectSchema).array(), z.lazy(() => MaintenanceUncheckedCreateWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutAssignedToInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceCreateOrConnectWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceCreateOrConnectWithoutAssignedToInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceCreateManyAssignedToInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceCreateNestedManyWithoutAssignedToInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceCreateWithoutAssignedToInputObjectSchema).array(), z.lazy(() => MaintenanceUncheckedCreateWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutAssignedToInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceCreateOrConnectWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceCreateOrConnectWithoutAssignedToInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceCreateManyAssignedToInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
