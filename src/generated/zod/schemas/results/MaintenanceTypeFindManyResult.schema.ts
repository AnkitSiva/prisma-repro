import { z } from 'zod';
export const MaintenanceTypeFindManyResultSchema = z.object({
  data: z.array(z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  intervalType: z.unknown(),
  intervalValue: z.number().int(),
  createdAt: z.date(),
  updatedAt: z.date(),
  equipment: z.unknown(),
  equipmentId: z.string(),
  questions: z.array(z.unknown()),
  maintenances: z.array(z.unknown())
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