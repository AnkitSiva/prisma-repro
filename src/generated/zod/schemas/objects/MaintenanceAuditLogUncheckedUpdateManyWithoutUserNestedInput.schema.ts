import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAuditLogCreateWithoutUserInputObjectSchema } from './MaintenanceAuditLogCreateWithoutUserInput.schema';
import { MaintenanceAuditLogUncheckedCreateWithoutUserInputObjectSchema } from './MaintenanceAuditLogUncheckedCreateWithoutUserInput.schema';
import { MaintenanceAuditLogCreateOrConnectWithoutUserInputObjectSchema } from './MaintenanceAuditLogCreateOrConnectWithoutUserInput.schema';
import { MaintenanceAuditLogUpsertWithWhereUniqueWithoutUserInputObjectSchema } from './MaintenanceAuditLogUpsertWithWhereUniqueWithoutUserInput.schema';
import { MaintenanceAuditLogCreateManyUserInputEnvelopeObjectSchema } from './MaintenanceAuditLogCreateManyUserInputEnvelope.schema';
import { MaintenanceAuditLogWhereUniqueInputObjectSchema } from './MaintenanceAuditLogWhereUniqueInput.schema';
import { MaintenanceAuditLogUpdateWithWhereUniqueWithoutUserInputObjectSchema } from './MaintenanceAuditLogUpdateWithWhereUniqueWithoutUserInput.schema';
import { MaintenanceAuditLogUpdateManyWithWhereWithoutUserInputObjectSchema } from './MaintenanceAuditLogUpdateManyWithWhereWithoutUserInput.schema';
import { MaintenanceAuditLogScalarWhereInputObjectSchema } from './MaintenanceAuditLogScalarWhereInput.schema'

export const MaintenanceAuditLogUncheckedUpdateManyWithoutUserNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogUncheckedUpdateManyWithoutUserNestedInput, Prisma.MaintenanceAuditLogUncheckedUpdateManyWithoutUserNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceAuditLogCreateWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateWithoutUserInputObjectSchema).array(), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutUserInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAuditLogCreateOrConnectWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateOrConnectWithoutUserInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceAuditLogUpsertWithWhereUniqueWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUpsertWithWhereUniqueWithoutUserInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAuditLogCreateManyUserInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceAuditLogUpdateWithWhereUniqueWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUpdateWithWhereUniqueWithoutUserInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceAuditLogUpdateManyWithWhereWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUpdateManyWithWhereWithoutUserInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceAuditLogUncheckedUpdateManyWithoutUserNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceAuditLogCreateWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateWithoutUserInputObjectSchema).array(), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutUserInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAuditLogCreateOrConnectWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateOrConnectWithoutUserInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceAuditLogUpsertWithWhereUniqueWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUpsertWithWhereUniqueWithoutUserInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAuditLogCreateManyUserInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceAuditLogUpdateWithWhereUniqueWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUpdateWithWhereUniqueWithoutUserInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceAuditLogUpdateManyWithWhereWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUpdateManyWithWhereWithoutUserInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema).array()]).optional()
}).strict();
