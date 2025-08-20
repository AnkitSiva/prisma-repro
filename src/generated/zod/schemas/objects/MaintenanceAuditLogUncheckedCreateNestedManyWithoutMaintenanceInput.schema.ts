import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogCreateWithoutMaintenanceInput.schema';
import { MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInput.schema';
import { MaintenanceAuditLogCreateOrConnectWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogCreateOrConnectWithoutMaintenanceInput.schema';
import { MaintenanceAuditLogCreateManyMaintenanceInputEnvelopeObjectSchema } from './MaintenanceAuditLogCreateManyMaintenanceInputEnvelope.schema';
import { MaintenanceAuditLogWhereUniqueInputObjectSchema } from './MaintenanceAuditLogWhereUniqueInput.schema'

export const MaintenanceAuditLogUncheckedCreateNestedManyWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogUncheckedCreateNestedManyWithoutMaintenanceInput, Prisma.MaintenanceAuditLogUncheckedCreateNestedManyWithoutMaintenanceInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema).array(), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAuditLogCreateOrConnectWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateOrConnectWithoutMaintenanceInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAuditLogCreateManyMaintenanceInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceAuditLogUncheckedCreateNestedManyWithoutMaintenanceInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema).array(), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAuditLogCreateOrConnectWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateOrConnectWithoutMaintenanceInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAuditLogCreateManyMaintenanceInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
