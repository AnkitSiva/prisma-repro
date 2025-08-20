import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAuditLogWhereUniqueInputObjectSchema } from './MaintenanceAuditLogWhereUniqueInput.schema';
import { MaintenanceAuditLogUpdateWithoutUserInputObjectSchema } from './MaintenanceAuditLogUpdateWithoutUserInput.schema';
import { MaintenanceAuditLogUncheckedUpdateWithoutUserInputObjectSchema } from './MaintenanceAuditLogUncheckedUpdateWithoutUserInput.schema';
import { MaintenanceAuditLogCreateWithoutUserInputObjectSchema } from './MaintenanceAuditLogCreateWithoutUserInput.schema';
import { MaintenanceAuditLogUncheckedCreateWithoutUserInputObjectSchema } from './MaintenanceAuditLogUncheckedCreateWithoutUserInput.schema'

export const MaintenanceAuditLogUpsertWithWhereUniqueWithoutUserInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogUpsertWithWhereUniqueWithoutUserInput, Prisma.MaintenanceAuditLogUpsertWithWhereUniqueWithoutUserInput> = z.object({
  where: z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceAuditLogUpdateWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedUpdateWithoutUserInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceAuditLogCreateWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutUserInputObjectSchema)])
}).strict();
export const MaintenanceAuditLogUpsertWithWhereUniqueWithoutUserInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceAuditLogUpdateWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedUpdateWithoutUserInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceAuditLogCreateWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutUserInputObjectSchema)])
}).strict();
