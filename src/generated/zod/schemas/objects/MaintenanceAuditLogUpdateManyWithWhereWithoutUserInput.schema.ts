import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAuditLogScalarWhereInputObjectSchema } from './MaintenanceAuditLogScalarWhereInput.schema';
import { MaintenanceAuditLogUpdateManyMutationInputObjectSchema } from './MaintenanceAuditLogUpdateManyMutationInput.schema';
import { MaintenanceAuditLogUncheckedUpdateManyWithoutUserInputObjectSchema } from './MaintenanceAuditLogUncheckedUpdateManyWithoutUserInput.schema'

export const MaintenanceAuditLogUpdateManyWithWhereWithoutUserInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogUpdateManyWithWhereWithoutUserInput, Prisma.MaintenanceAuditLogUpdateManyWithWhereWithoutUserInput> = z.object({
  where: z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAuditLogUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedUpdateManyWithoutUserInputObjectSchema)])
}).strict();
export const MaintenanceAuditLogUpdateManyWithWhereWithoutUserInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAuditLogUpdateManyMutationInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedUpdateManyWithoutUserInputObjectSchema)])
}).strict();
