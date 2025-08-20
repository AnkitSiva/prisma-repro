import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateWithoutAssignedToInputObjectSchema } from './MaintenanceCreateWithoutAssignedToInput.schema';
import { MaintenanceUncheckedCreateWithoutAssignedToInputObjectSchema } from './MaintenanceUncheckedCreateWithoutAssignedToInput.schema';
import { MaintenanceCreateOrConnectWithoutAssignedToInputObjectSchema } from './MaintenanceCreateOrConnectWithoutAssignedToInput.schema';
import { MaintenanceUpsertWithWhereUniqueWithoutAssignedToInputObjectSchema } from './MaintenanceUpsertWithWhereUniqueWithoutAssignedToInput.schema';
import { MaintenanceCreateManyAssignedToInputEnvelopeObjectSchema } from './MaintenanceCreateManyAssignedToInputEnvelope.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceUpdateWithWhereUniqueWithoutAssignedToInputObjectSchema } from './MaintenanceUpdateWithWhereUniqueWithoutAssignedToInput.schema';
import { MaintenanceUpdateManyWithWhereWithoutAssignedToInputObjectSchema } from './MaintenanceUpdateManyWithWhereWithoutAssignedToInput.schema';
import { MaintenanceScalarWhereInputObjectSchema } from './MaintenanceScalarWhereInput.schema'

export const MaintenanceUncheckedUpdateManyWithoutAssignedToNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceUncheckedUpdateManyWithoutAssignedToNestedInput, Prisma.MaintenanceUncheckedUpdateManyWithoutAssignedToNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceCreateWithoutAssignedToInputObjectSchema).array(), z.lazy(() => MaintenanceUncheckedCreateWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutAssignedToInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceCreateOrConnectWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceCreateOrConnectWithoutAssignedToInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceUpsertWithWhereUniqueWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUpsertWithWhereUniqueWithoutAssignedToInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceCreateManyAssignedToInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceUpdateWithWhereUniqueWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUpdateWithWhereUniqueWithoutAssignedToInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceUpdateManyWithWhereWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUpdateManyWithWhereWithoutAssignedToInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceScalarWhereInputObjectSchema), z.lazy(() => MaintenanceScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceUncheckedUpdateManyWithoutAssignedToNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceCreateWithoutAssignedToInputObjectSchema).array(), z.lazy(() => MaintenanceUncheckedCreateWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutAssignedToInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceCreateOrConnectWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceCreateOrConnectWithoutAssignedToInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceUpsertWithWhereUniqueWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUpsertWithWhereUniqueWithoutAssignedToInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceCreateManyAssignedToInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceUpdateWithWhereUniqueWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUpdateWithWhereUniqueWithoutAssignedToInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceUpdateManyWithWhereWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUpdateManyWithWhereWithoutAssignedToInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceScalarWhereInputObjectSchema), z.lazy(() => MaintenanceScalarWhereInputObjectSchema).array()]).optional()
}).strict();
