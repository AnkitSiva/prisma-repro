import { z } from 'zod';
export const MaintenanceFindManyResultSchema = z.object({
  data: z.array(z.object({
  id: z.string(),
  scheduledAt: z.date().optional(),
  completedAt: z.date().optional(),
  status: z.unknown(),
  notes: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
  equipment: z.unknown(),
  equipmentId: z.string(),
  maintenanceType: z.unknown(),
  maintenanceTypeId: z.string(),
  assignedTo: z.unknown().optional(),
  assignedToId: z.string().optional(),
  files: z.array(z.unknown()),
  protocols: z.array(z.unknown()),
  auditLogs: z.array(z.unknown())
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