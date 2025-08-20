import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAuditLogWhereUniqueInputObjectSchema } from './MaintenanceAuditLogWhereUniqueInput.schema';
import { MaintenanceAuditLogUpdateWithoutUserInputObjectSchema } from './MaintenanceAuditLogUpdateWithoutUserInput.schema';
import { MaintenanceAuditLogUncheckedUpdateWithoutUserInputObjectSchema } from './MaintenanceAuditLogUncheckedUpdateWithoutUserInput.schema'

export const MaintenanceAuditLogUpdateWithWhereUniqueWithoutUserInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogUpdateWithWhereUniqueWithoutUserInput, Prisma.MaintenanceAuditLogUpdateWithWhereUniqueWithoutUserInput> = z.object({
  where: z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAuditLogUpdateWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedUpdateWithoutUserInputObjectSchema)])
}).strict();
export const MaintenanceAuditLogUpdateWithWhereUniqueWithoutUserInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAuditLogUpdateWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedUpdateWithoutUserInputObjectSchema)])
}).strict();
