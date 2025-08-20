import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAuditLogCreateWithoutUserInputObjectSchema } from './MaintenanceAuditLogCreateWithoutUserInput.schema';
import { MaintenanceAuditLogUncheckedCreateWithoutUserInputObjectSchema } from './MaintenanceAuditLogUncheckedCreateWithoutUserInput.schema';
import { MaintenanceAuditLogCreateOrConnectWithoutUserInputObjectSchema } from './MaintenanceAuditLogCreateOrConnectWithoutUserInput.schema';
import { MaintenanceAuditLogCreateManyUserInputEnvelopeObjectSchema } from './MaintenanceAuditLogCreateManyUserInputEnvelope.schema';
import { MaintenanceAuditLogWhereUniqueInputObjectSchema } from './MaintenanceAuditLogWhereUniqueInput.schema'

export const MaintenanceAuditLogUncheckedCreateNestedManyWithoutUserInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogUncheckedCreateNestedManyWithoutUserInput, Prisma.MaintenanceAuditLogUncheckedCreateNestedManyWithoutUserInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceAuditLogCreateWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateWithoutUserInputObjectSchema).array(), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutUserInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAuditLogCreateOrConnectWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateOrConnectWithoutUserInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAuditLogCreateManyUserInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const MaintenanceAuditLogUncheckedCreateNestedManyWithoutUserInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceAuditLogCreateWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateWithoutUserInputObjectSchema).array(), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutUserInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => MaintenanceAuditLogCreateOrConnectWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateOrConnectWithoutUserInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => MaintenanceAuditLogCreateManyUserInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
