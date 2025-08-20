import { z } from 'zod';
export const MaintenanceAuditLogFindManyResultSchema = z.object({
  data: z.array(z.object({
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
})),
  pagination: z.object({
  page: z.number().int().min(1),
  pageSize: z.number().int().min(1),
  total: z.number().int().min(0),
  totalPages: z.number().int().min(0),
  hasNext: z.boolean(),
  hasPrev: z.boolean()
})
});