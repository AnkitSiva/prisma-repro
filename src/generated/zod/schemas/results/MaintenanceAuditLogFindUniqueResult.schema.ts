import { z } from 'zod';
export const MaintenanceAuditLogFindUniqueResultSchema = z.nullable(z.object({
  id: z.string(),
  action: z.string(),
  oldValue: z.string().optional(),
  newValue: z.string().optional(),
  description: z.string().optional(),
  createdAt: z.date(),
  maintenance: z.unknown(),
  maintenanceId: z.string(),
  user: z.unknown(),
  userId: z.string()
}));