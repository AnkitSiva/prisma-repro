import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAuditLogWhereUniqueInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogWhereUniqueInput, Prisma.MaintenanceAuditLogWhereUniqueInput> = z.object({
  id: z.string()
}).strict();
export const MaintenanceAuditLogWhereUniqueInputObjectZodSchema = z.object({
  id: z.string()
}).strict();
