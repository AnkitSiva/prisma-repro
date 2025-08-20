import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogCreateWithoutMaintenanceInput.schema';
import { MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInput.schema';
import { MaintenanceAuditLogCreateOrConnectWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogCreateOrConnectWithoutMaintenanceInput.schema';
import { MaintenanceAuditLogUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogUpsertWithWhereUniqueWithoutMaintenanceInput.schema';
import { MaintenanceAuditLogCreateManyMaintenanceInputEnvelopeObjectSchema } from './MaintenanceAuditLogCreateManyMaintenanceInputEnvelope.schema';
import { MaintenanceAuditLogWhereUniqueInputObjectSchema } from './MaintenanceAuditLogWhereUniqueInput.schema';
import { MaintenanceAuditLogUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogUpdateWithWhereUniqueWithoutMaintenanceInput.schema';
import { MaintenanceAuditLogUpdateManyWithWhereWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogUpdateManyWithWhereWithoutMaintenanceInput.schema';
import { MaintenanceAuditLogScalarWhereInputObjectSchema } from './MaintenanceAuditLogScalarWhereInput.schema'

export const MaintenanceAuditLogUncheckedUpdateManyWithoutMaintenanceNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogUncheckedUpdateManyWithoutMaintenanceNestedInput, Prisma.MaintenanceAuditLogUncheckedUpdateManyWithoutMaintenanceNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema).array(), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAuditLogCreateOrConnectWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateOrConnectWithoutMaintenanceInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceAuditLogUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAuditLogCreateManyMaintenanceInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceAuditLogUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceAuditLogUpdateManyWithWhereWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUpdateManyWithWhereWithoutMaintenanceInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceAuditLogUncheckedUpdateManyWithoutMaintenanceNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema).array(), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAuditLogCreateOrConnectWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateOrConnectWithoutMaintenanceInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => MaintenanceAuditLogUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAuditLogCreateManyMaintenanceInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => MaintenanceAuditLogUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => MaintenanceAuditLogUpdateManyWithWhereWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUpdateManyWithWhereWithoutMaintenanceInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema).array()]).optional()
}).strict();
