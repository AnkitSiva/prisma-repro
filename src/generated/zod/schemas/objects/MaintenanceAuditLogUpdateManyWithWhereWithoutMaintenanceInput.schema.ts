import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAuditLogScalarWhereInputObjectSchema } from './MaintenanceAuditLogScalarWhereInput.schema';
import { MaintenanceAuditLogUpdateManyMutationInputObjectSchema } from './MaintenanceAuditLogUpdateManyMutationInput.schema';
import { MaintenanceAuditLogUncheckedUpdateManyWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogUncheckedUpdateManyWithoutMaintenanceInput.schema'

export const MaintenanceAuditLogUpdateManyWithWhereWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogUpdateManyWithWhereWithoutMaintenanceInput, Prisma.MaintenanceAuditLogUpdateManyWithWhereWithoutMaintenanceInput> = z.object({
  where: z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAuditLogUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedUpdateManyWithoutMaintenanceInputObjectSchema)])
}).strict();
export const MaintenanceAuditLogUpdateManyWithWhereWithoutMaintenanceInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAuditLogUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedUpdateManyWithoutMaintenanceInputObjectSchema)])
}).strict();
